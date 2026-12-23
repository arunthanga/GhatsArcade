"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { ValidationError } from "@/lib/errors";
import { followUpNoteSchema, leadInquirySchema, leadStatusSchema } from "@/lib/validation";
import { captureLead, updateLeadStatus } from "@/server/leads";
import { requirePermission } from "@/server/session";

export async function save(form: FormData) {
  const user = await requirePermission("lead:update");
  const get = (key: string) => String(form.get(key) ?? "").trim();
  const action = get("action"),
    version = Number(get("version")),
    detail = get("detail").slice(0, 2000);
  let id = get("id"),
    error = "";
  const date = get("date") ? new Date(get("date") + ":00+05:30") : null;
  try {
    if (action === "intake") {
      const parsed = leadInquirySchema.safeParse(Object.fromEntries(form));
      if (!parsed.success) throw new ValidationError("Check the contact and phone fields.");
      const row = await captureLead(parsed.data, undefined, user.id);
      id = row.id;
    } else if (action === "stage") {
      await updateLeadStatus({
        actorRole: user.role,
        actor: user.id,
        id,
        status: leadStatusSchema.parse(get("status")),
        version,
        outcome: detail,
        visit: get("status") === "site_visit_scheduled" ? (date ?? undefined) : undefined,
      });
    } else
      await prisma.$transaction(async (tx) => {
        const lead = await tx.lead.findUniqueOrThrow({ where: { id }, include: { contact: true } });
        if (lead.version !== version)
          throw new ValidationError(
            "Another change was saved. Review the updated record and retry.",
          );
        const where = { id, version };
        await tx.lead.update({ where, data: { version: { increment: 1 } } });
        let log = detail;
        if (action === "note" || action === "reply") {
          const note = followUpNoteSchema.parse({ contactMethod: get("method"), noteText: detail });
          await tx.followUpNote.create({ data: { ...note, leadId: id, authorId: user.id } });
          if (action === "reply") {
            const ids = form.getAll("answered").map(String);
            if (!ids.length || lead.contact?.suppressed)
              throw new ValidationError(
                "Select the inquiries answered and check contact preferences.",
              );
            await tx.inquiry.updateMany({
              where: { leadId: id, id: { in: ids }, replied: null },
              data: { replied: new Date(), repliedBy: user.id },
            });
            log = ids.join(", ");
          } else log = note.contactMethod;
        } else if (action === "task") {
          if (!date || !detail || lead.closed || !get("task"))
            throw new ValidationError("Enter a next action, date and outcome.");
          await tx.lead.update({ where: { id }, data: { due: date, nextAction: get("task") } });
          log = detail + " → " + get("task") + " · " + date.toISOString();
        } else if (action === "assign" && user.role === "OWNER") {
          const staff = await tx.user.findFirstOrThrow({
            where: { id: get("staff"), isActive: true, role: { in: ["OWNER", "ADMIN"] } },
          });
          await tx.lead.update({ where: { id }, data: { assignedId: staff.id } });
          log = staff.name;
        } else if (
          action === "visit" &&
          lead.visit &&
          !lead.closed &&
          ["attended", "cancelled", "no-show", "rescheduled"].includes(get("state"))
        ) {
          if (!detail || (get("state") === "rescheduled" && !date))
            throw new ValidationError("Include the outcome and the new date if rescheduling.");
          await tx.lead.update({
            where: { id },
            data: {
              visitState: get("state"),
              visit: get("state") === "rescheduled" ? date : undefined,
            },
          });
          log = get("state") + " · " + detail + " " + (date?.toISOString() ?? "");
        } else if (action === "preference" && lead.contact && detail) {
          await tx.contact.update({
            where: { id: lead.contact.id },
            data: { suppressed: !lead.contact.suppressed },
          });
          log = (lead.contact.suppressed ? "Resumed " : "Paused ") + detail;
        } else if (action === "cofarmer" && lead.status === "converted") {
          await tx.lead.update({ where: { id }, data: { isCofarmer: !lead.isCofarmer } });
          log = String(!lead.isCofarmer);
        } else if (action === "link" && user.role === "OWNER" && lead.contact && detail) {
          const target = get("target") || null;
          if (target) {
            await tx.contact.findFirstOrThrow({
              where: {
                id: target,
                phone: lead.contact.phone,
                mergedInto: null,
                NOT: { id: lead.contact.id },
              },
            });
            if (await tx.contact.count({ where: { mergedInto: lead.contact.id } }))
              throw new ValidationError("Unlink grouped contacts first.");
          }
          await tx.contact.update({
            where: { id: lead.contact.id },
            data: { mergedInto: target, review: !target },
          });
          log = JSON.stringify({ from: lead.contact.mergedInto, to: target, reason: detail });
        } else throw new ValidationError("Check required fields and permissions.");
        await tx.activity.create({ data: { actor: user.id, leadId: id, action, detail: log } });
      });
  } catch (e) {
    error =
      e instanceof ValidationError
        ? e.message
        : "Could not save. Check the current record and retry.";
  }
  revalidatePath("/admin/leads");
  redirect("/admin/leads?" + new URLSearchParams({ id, ...(error ? { error } : {}) }));
}
