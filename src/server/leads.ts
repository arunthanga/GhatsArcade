// Lead capture + CRM service layer (requirements.md Section 3). Public capture is open;
// status updates and follow-up notes require an authenticated Owner/Admin. All writes
// funnel through here so role checks (src/lib/roles.ts) and the status pipeline
// (src/lib/lead-status.ts) are enforced server-side, never only in the UI.

import { prisma } from "@/lib/db";
import { AuthorizationError, NotFoundError, ValidationError } from "@/lib/errors";
import { canTransitionLeadStatus } from "@/lib/lead-status";
import { can } from "@/lib/roles";
import type { LeadInquiryInput } from "@/lib/validation";
import { normalizePhone } from "@/lib/whatsapp";
import type { ContactMethod, LeadStatus, LeadType } from "@/types";

const LEAD_INCLUDE = {
  sourceListing: { select: { id: true, title: true, slug: true } },
  sourceProject: { select: { id: true, title: true, slug: true } },
  sourceBlogPost: { select: { id: true, title: true, slug: true } },
  followUpNotes: {
    orderBy: { createdAt: "desc" },
    include: { author: { select: { id: true, name: true } } },
  },
} as const;

function assertCanView(actorRole: unknown): void {
  if (!can(actorRole, "lead:view")) {
    throw new AuthorizationError("You are not allowed to view leads.");
  }
}

function assertCanUpdate(actorRole: unknown): void {
  if (!can(actorRole, "lead:update")) {
    throw new AuthorizationError("You are not allowed to update leads.");
  }
}

// Resolve a foreign-key reference, fail-open to null: a stale/spoofed id must never
// block a genuine inquiry from being captured.
async function resolveRef(
  id: string | undefined,
  exists: (id: string) => Promise<{ id: string } | null>,
): Promise<string | null> {
  if (!id) {
    return null;
  }
  return (await exists(id))?.id ?? null;
}

// Canonical storage form: +{digits}. Makes dedup lookups index-friendly going forward.
function canonicalPhone(phone: string): string {
  const raw = normalizePhone(phone);
  const digits = raw.length === 10 && !phone.trim().startsWith("+") ? "91" + raw : raw;
  return digits.length > 0 ? `+${digits}` : phone.trim();
}

// Higher-intent capture surfaces win when the same phone submits again.
const LEAD_TYPE_RANK: Record<LeadType, number> = {
  inquiry: 0,
  site_visit_request: 1,
  callback: 2,
  lead_magnet_download: 3,
};

function preferredLeadType(existing: string, incoming: LeadType): LeadType {
  const existingRank = LEAD_TYPE_RANK[existing as LeadType] ?? 99;
  const incomingRank = LEAD_TYPE_RANK[incoming] ?? 99;
  return incomingRank < existingRank ? incoming : (existing as LeadType);
}

// Repeat enquiries append to (never overwrite) the lead message history, so a frequent
// re-submitter could otherwise grow this field without bound. Cap the stored history and
// keep the most recent entries — older context is dropped from the front, which is where
// the least relevant detail lives.
const MAX_MERGED_MESSAGE_LENGTH = 4000;

function capMessageHistory(message: string): string {
  if (message.length <= MAX_MERGED_MESSAGE_LENGTH) {
    return message;
  }
  const truncated = message.slice(message.length - MAX_MERGED_MESSAGE_LENGTH);
  // Drop the partial first line so the kept history starts on a clean entry.
  const firstBreak = truncated.indexOf("\n");
  const body = firstBreak >= 0 ? truncated.slice(firstBreak + 1) : truncated;
  return `[Earlier history trimmed]\n${body}`;
}

// Build the merged `message` when a repeat enquiry arrives from a known phone.
// The new enquiry is appended (never overwrites history) and tagged so the CRM
// can see it was a follow-up rather than the original.
function mergeMessage(existing: string | null, incoming: string | null): string | null {
  const stamp = new Date().toISOString().slice(0, 10);
  const addition = `[Repeat enquiry ${stamp}]${incoming ? ` ${incoming}` : ""}`;
  const merged = existing ? `${existing}\n${addition}` : addition;
  return capMessageHistory(merged);
}

export async function captureLead(data: LeadInquiryInput, magnetId?: string, actor = "public") {
  const submission = data.submission ?? crypto.randomUUID();
  const phone = canonicalPhone(data.phone);
  return prisma.$transaction(async (tx) => {
    // Serialize only submissions matching the same key or phone.
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(11,hashtext(${submission}))`;
    const prior = await tx.inquiry.findUnique({ where: { submission }, include: { lead: true } });
    if (prior) return { ...prior.lead, receipt: prior.id };
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(12,hashtext(${phone}))`;
    const owner = await tx.user.findFirstOrThrow({ where: { role: "OWNER", isActive: true } });
    const matches = await tx.contact.findMany({ where: { phone } });
    const same = matches.filter(
      (c) =>
        c.name.trim().toLowerCase() === data.name.trim().toLowerCase() &&
        (!data.email || !c.email || c.email.toLowerCase() === data.email.toLowerCase()),
    );
    const contact =
      same.length === 1
        ? same[0]
        : await tx.contact.create({
            data: { name: data.name, phone, email: data.email || null, review: matches.length > 0 },
          });
    if (!contact.email && data.email)
      await tx.contact.update({ where: { id: contact.id }, data: { email: data.email } });
    const due = new Date(Date.now() + 86400000);
    const [sourceListingId, sourceProjectId, sourceBlogPostId] = await Promise.all([
      resolveRef(data.sourceListingId, (id) =>
        tx.listing.findUnique({ where: { id }, select: { id: true } }),
      ),
      resolveRef(data.sourceProjectId, (id) =>
        tx.project.findUnique({ where: { id }, select: { id: true } }),
      ),
      resolveRef(data.sourceBlogPostId, (id) =>
        tx.blogPost.findUnique({ where: { id }, select: { id: true } }),
      ),
    ]);

    const where = {
      contactId: contact.id,
      sourceProjectId,
      sourceListingId,
      projectInterest: data.projectInterest || null,
    };
    const existing = await tx.lead.findFirst({
      where: { ...where, status: { notIn: ["converted", "lost"] } },
    });
    const previous = existing
      ? null
      : await tx.lead.findFirst({ where, orderBy: { createdAt: "desc" } });
    const lead = existing
      ? await tx.lead.update({
          where: { id: existing.id, version: existing.version },
          data: {
            version: { increment: 1 },
            due: existing.due && existing.due < due ? existing.due : due,
            // Enrich only fields we did not already have — never clobber CRM data.
            name: existing.name.trim().length > 0 ? existing.name : data.name,
            email: existing.email ?? (data.email ? data.email : null),
            whatsapp: existing.whatsapp ?? (data.whatsapp ? data.whatsapp : null),
            preferredDate: existing.preferredDate ?? data.preferredDate ?? null,
            preferredCallSlot: existing.preferredCallSlot ?? data.preferredCallSlot ?? null,
            preferredTimezone:
              existing.preferredTimezone ??
              (data.preferredTimezone ? data.preferredTimezone : null),
            projectInterest:
              existing.projectInterest ?? (data.projectInterest ? data.projectInterest : null),
            plotInterest: existing.plotInterest ?? (data.plotInterest ? data.plotInterest : null),
            sourcePage: existing.sourcePage ?? (data.sourcePage ? data.sourcePage : null),
            sourceListingId: existing.sourceListingId ?? sourceListingId,
            sourceProjectId: existing.sourceProjectId ?? sourceProjectId,
            sourceBlogPostId: existing.sourceBlogPostId ?? sourceBlogPostId,
            leadType: preferredLeadType(existing.leadType, data.leadType),
            phone: canonicalPhone(existing.phone),
            message: mergeMessage(existing.message, data.message ? data.message : null),
          },
        })
      : await tx.lead.create({
          data: {
            contactId: contact.id,
            assignedId: owner.id,
            due,
            previousId: previous?.id,
            visitState: data.leadType === "site_visit_request" ? "requested" : null,
            name: data.name,
            email: data.email ? data.email : null,
            phone: canonicalPhone(data.phone),
            whatsapp: data.whatsapp ? data.whatsapp : null,
            buyerType: data.buyerType,
            leadType: data.leadType,
            message: data.message ? data.message : null,
            isCofarmer: data.isCofarmer,
            preferredDate: data.preferredDate ?? null,
            preferredCallSlot: data.preferredCallSlot ?? null,
            preferredTimezone: data.preferredTimezone ? data.preferredTimezone : null,
            projectInterest: data.projectInterest ? data.projectInterest : null,
            plotInterest: data.plotInterest ? data.plotInterest : null,
            sourcePage: data.sourcePage ? data.sourcePage : null,
            status: "new",
            sourceListingId,
            sourceProjectId,
            sourceBlogPostId,
          },
        });
    const receipt = await tx.inquiry.create({
      data: {
        submission,
        leadId: lead.id,
        payload: JSON.parse(JSON.stringify(data)),
        source: data.sourcePage || data.leadType,
        delivery:
          actor === "public" && data.email && !contact.suppressed && process.env.RESEND_API_KEY
            ? "pending"
            : "off",
      },
    });
    await tx.activity.create({
      data: { actor, action: "Opened inquiry", leadId: lead.id, detail: receipt.id },
    });
    if (magnetId)
      await tx.leadMagnetAsset.update({
        where: { id: magnetId },
        data: { downloadCount: { increment: 1 } },
      });
    return { ...lead, receipt: receipt.id };
  });
}

export async function listLeads(args: { actorRole: unknown; status?: LeadStatus }) {
  assertCanView(args.actorRole);
  return prisma.lead.findMany({
    where: args.status ? { status: args.status } : undefined,
    include: LEAD_INCLUDE,
    orderBy: { createdAt: "desc" },
  });
}

export async function getLead(args: { actorRole: unknown; id: string }) {
  assertCanView(args.actorRole);
  const lead = await prisma.lead.findUnique({ where: { id: args.id }, include: LEAD_INCLUDE });
  if (!lead) {
    throw new NotFoundError("Lead not found.");
  }
  return lead;
}

export async function updateLeadStatus(args: {
  actorRole: unknown;
  id: string;
  status: LeadStatus;
  actor?: string;
  version?: number;
  outcome?: string;
  visit?: Date;
}) {
  assertCanUpdate(args.actorRole);
  const existing = await prisma.lead.findUnique({
    where: { id: args.id },
  });
  if (!existing) {
    throw new NotFoundError("Lead not found.");
  }
  if (!canTransitionLeadStatus(existing.status, args.status)) {
    throw new ValidationError(`Cannot change status from ${existing.status} to ${args.status}.`);
  }
  const closed = ["lost", "converted"].includes(args.status);
  if (closed && !args.outcome?.trim())
    throw new ValidationError("Enter a loss reason or the converted property.");
  if (args.status === "site_visit_scheduled" && !args.visit)
    throw new ValidationError("Confirm the visit date and time.");
  return prisma.$transaction(async (tx) => {
    const changed = await tx.lead.updateMany({
      where: { id: args.id, version: args.version ?? existing.version, status: existing.status },
      data: {
        status: args.status,
        version: { increment: 1 },
        ...(closed
          ? { closed: new Date(), outcome: args.outcome, due: null, nextAction: null }
          : {}),
        ...(args.visit ? { visit: args.visit, visitState: "confirmed" } : {}),
      },
    });
    if (!changed.count)
      throw new ValidationError("This opportunity changed. Refresh and try again.");
    await tx.activity.create({
      data: {
        actor: args.actor ?? String(args.actorRole),
        leadId: args.id,
        action: existing.status + " → " + args.status,
        detail: args.outcome || args.visit?.toISOString() || "",
      },
    });
    return tx.lead.findUniqueOrThrow({ where: { id: args.id }, include: LEAD_INCLUDE });
  });
}

export async function addFollowUpNote(args: {
  actorRole: unknown;
  authorId: string;
  leadId: string;
  noteText: string;
  contactMethod: ContactMethod;
}) {
  assertCanUpdate(args.actorRole);
  const lead = await prisma.lead.findUnique({ where: { id: args.leadId }, select: { id: true } });
  if (!lead) {
    throw new NotFoundError("Lead not found.");
  }
  return prisma.followUpNote.create({
    data: {
      leadId: args.leadId,
      authorId: args.authorId,
      noteText: args.noteText,
      contactMethod: args.contactMethod,
    },
  });
}
