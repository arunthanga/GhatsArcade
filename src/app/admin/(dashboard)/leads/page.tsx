import { prisma } from "@/lib/db";
import { canTransitionLeadStatus } from "@/lib/lead-status";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { requirePermission } from "@/server/session";
import { CONTACT_METHODS, LEAD_STATUSES } from "@/types";
import { save } from "./actions";
import "./crm.css";

const stamp = (date: Date | null, zone = "Asia/Kolkata") => {
  if (!date) return "—";
  try {
    return date.toLocaleString("en-IN", {
      timeZone: zone,
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return "—";
  }
};
export default async function Leads({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const user = await requirePermission("lead:view"),
    owner = user.role === "OWNER";
  const p = await searchParams;
  const staff = await prisma.user.findMany({
    where: { isActive: true },
    select: { id: true, name: true },
  });
  const now = Date.now(),
    since = (hours: number) => new Date(now - hours * 3600000);
  const lead = p.id
    ? await prisma.lead.findUnique({
        where: { id: p.id },
        include: {
          contact: true,
          assigned: true,
          inquiries: { orderBy: { received: "desc" } },
          followUpNotes: { include: { author: { select: { name: true } } } },
        },
      })
    : null;
  if (lead) {
    const l = lead,
      c = l.contact;
    const related = c
      ? await prisma.contact.findMany({
          where: { phone: c.phone },
          include: { leads: { select: { id: true, status: true, projectInterest: true } } },
        })
      : [];
    const events = await prisma.activity.findMany({
      where: { leadId: l.id },
      orderBy: { createdAt: "desc" },
    });
    const hidden = (
      <>
        <input type="hidden" name="id" value={l.id} />
        <input type="hidden" name="version" value={l.version} />
      </>
    );
    const time = (
      <label>
        India time
        <input type="datetime-local" name="date" />
      </label>
    );
    return (
      <main className="crm">
        <a href="/admin/leads">← Sales queue</a>
        {p.error && <p role="alert">{p.error}</p>}
        <h1>{l.name}</h1>
        <p>
          {l.projectInterest || l.sourcePage} · {l.status.replaceAll("_", " ")} · {l.assigned?.name}
        </p>
        <p>
          {l.phone} · {l.email}{" "}
          {c?.suppressed ? (
            " · Contact paused"
          ) : (
            <a href={buildWhatsAppLink(l.whatsapp || l.phone)}>WhatsApp ↗</a>
          )}
        </p>
        <p>
          {l.preferredCallSlot} {l.preferredTimezone} · Requested visit{" "}
          {l.preferredDate?.toISOString().slice(0, 10) || "—"} · {l.plotInterest}
        </p>
        <section>
          <h2>Inquiries & replies</h2>
          <form action={save}>
            {hidden}
            {l.inquiries.map((i) => {
              const d = i.payload as Record<string, string>;
              return (
                <article key={i.id}>
                  <strong>
                    {stamp(i.received)} · {i.source}
                  </strong>{" "}
                  {d.campaign} {d.language}
                  <p>
                    {d.message || d.projectInterest} {d.plotInterest} {d.preferredCallSlot}{" "}
                    {d.preferredTimezone}
                  </p>
                  {i.replied ? (
                    <small>Answered {stamp(i.replied)}</small>
                  ) : (
                    <label>
                      <input type="checkbox" name="answered" value={i.id} /> Reply due{" "}
                      {stamp(new Date(+i.received + 86400000))}
                    </label>
                  )}
                  {i.delivery === "failed" && <p role="alert">Confirmation email failed</p>}
                </article>
              );
            })}
            <select name="method" aria-label="Channel">
              {CONTACT_METHODS.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
            <input required name="detail" placeholder="Conversation or note" />
            <button type="submit" name="action" value="note">
              Add note
            </button>
            {!c?.suppressed && (
              <button type="submit" name="action" value="reply">
                Log reply to selected
              </button>
            )}
          </form>
        </section>
        {!l.closed && (
          <section>
            <h2>
              {l.nextAction} · {stamp(l.due)} IST
            </h2>
            {l.preferredTimezone && <p>Buyer time {stamp(l.due, l.preferredTimezone)}</p>}
            <form action={save}>
              {hidden}
              <input name="task" required placeholder="Next action" />
              {time}
              <input name="detail" placeholder="Outcome or reason" required />
              <button type="submit" name="action" value="task">
                Update follow-up
              </button>
            </form>
            <form action={save}>
              {hidden}
              <select name="status" aria-label="New stage">
                {LEAD_STATUSES.filter(
                  (s) => s !== l.status && canTransitionLeadStatus(l.status, s),
                ).map((s) => (
                  <option key={s} value={s}>
                    {s.replaceAll("_", " ")}
                  </option>
                ))}
              </select>
              {time}
              <input name="detail" placeholder="Property sold or loss reason" />
              <button type="submit" name="action" value="stage">
                Change stage
              </button>
            </form>
            {l.visit && (
              <>
                <h2>
                  Visit · {stamp(l.visit)} · {l.visitState}
                </h2>
                <form action={save}>
                  {hidden}
                  <select name="state" aria-label="Visit outcome">
                    {["attended", "cancelled", "no-show", "rescheduled"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                  {time}
                  <input required name="detail" placeholder="Visit notes" />
                  <button type="submit" name="action" value="visit">
                    Record visit
                  </button>
                </form>
              </>
            )}
            {owner && (
              <form action={save}>
                {hidden}
                <select name="staff" aria-label="Assigned staff" defaultValue={l.assignedId ?? ""}>
                  {staff.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
                <button type="submit" name="action" value="assign">
                  Reassign
                </button>
              </form>
            )}
          </section>
        )}
        {l.status === "converted" && (
          <form action={save}>
            {hidden}
            <button type="submit" name="action" value="cofarmer">
              {l.isCofarmer ? "Remove" : "Mark"} co-farmer
            </button>
          </form>
        )}
        <section>
          <h2>Contact preferences & related sales</h2>
          <form action={save}>
            {hidden}
            <input required name="detail" placeholder="Consent or opt-out record" />
            <button type="submit" name="action" value="preference">
              {c?.suppressed ? "Resume" : "Pause"} contact
            </button>
          </form>
          {related.map((r) => (
            <article key={r.id}>
              {r.name} · {r.email} {r.mergedInto ? " · Linked" : ""}{" "}
              {r.leads.map((x) => (
                <a key={x.id} href={"?id=" + x.id}>
                  {x.projectInterest || "Inquiry"} · {x.status}{" "}
                </a>
              ))}
            </article>
          ))}
          {owner && related.length > 1 && (
            <form action={save}>
              {hidden}
              <select aria-label="Group duplicate" name="target" defaultValue={c?.mergedInto ?? ""}>
                <option value="">Keep separate</option>
                {related
                  .filter((r) => r.id !== c?.id && !r.mergedInto)
                  .map((r) => (
                    <option key={r.id} value={r.id}>
                      Group with {r.name} {r.email}
                    </option>
                  ))}
              </select>
              <input name="detail" required placeholder="Reason" />
              <button type="submit" name="action" value="link">
                Save grouping
              </button>
            </form>
          )}
        </section>
        <section>
          <h2>History</h2>
          {[
            ...events.map((e) => ({
              id: e.id,
              date: e.createdAt,
              text: e.action + " · " + e.detail,
              by: staff.find((a) => a.id === e.actor)?.name || e.actor,
            })),
            ...l.followUpNotes.map((n) => ({
              id: n.id,
              date: n.createdAt,
              text: n.contactMethod + " · " + n.noteText,
              by: n.author.name,
            })),
          ]
            .sort((a, b) => +b.date - +a.date)
            .map((n) => (
              <article key={n.id}>
                <small>
                  {stamp(n.date)} · {n.by}
                </small>
                <p>{n.text}</p>
              </article>
            ))}
        </section>
      </main>
    );
  }
  const page = Math.min(100000, Math.max(0, Math.floor(Number(p.page) || 0)));
  const q = p.q?.trim();
  const where = {
    assignedId: p.staff || undefined,
    status: p.status || undefined,
    projectInterest: p.project ? { contains: p.project, mode: "insensitive" as const } : undefined,
    sourcePage: p.source ? { contains: p.source } : undefined,
    ...(q
      ? {
          OR: [
            { name: { contains: q, mode: "insensitive" as const } },
            { email: { contains: q, mode: "insensitive" as const } },
            { phone: { contains: q } },
            { id: q },
          ],
        }
      : {}),
    ...(p.queue === "due"
      ? { due: { lte: new Date() } }
      : p.queue === "visits"
        ? { visit: { gte: new Date() }, visitState: { in: ["confirmed", "rescheduled"] } }
        : p.queue === "review"
          ? { contact: { review: true } }
          : p.queue === "waiting"
            ? { inquiries: { some: { replied: null } } }
            : p.queue === "late"
              ? { inquiries: { some: { replied: null, received: { lte: since(24) } } } }
              : {}),
  };
  const [rows, total, waiting, late, due, visits, week, overdue, ontime, contacts, failed] =
    await Promise.all([
      prisma.lead.findMany({
        where,
        orderBy: [{ due: "asc" }, { id: "asc" }],
        take: 25,
        skip: page * 25,
        include: {
          assigned: { select: { name: true } },
          contact: true,
          inquiries: { where: { replied: null }, orderBy: { received: "asc" }, take: 1 },
        },
      }),
      prisma.lead.count({ where }),
      prisma.inquiry.count({ where: { replied: null } }),
      prisma.inquiry.count({ where: { replied: null, received: { lte: since(24) } } }),
      prisma.lead.count({ where: { due: { lte: new Date() } } }),
      prisma.lead.count({
        where: { visit: { gte: new Date() }, visitState: { in: ["confirmed", "rescheduled"] } },
      }),
      prisma.lead.groupBy({
        by: ["status"],
        where: { createdAt: { gte: since(168) } },
        _count: true,
      }),
      prisma.inquiry.findMany({
        where: { received: { gte: since(192), lte: since(24) } },
        select: { received: true, replied: true },
      }),
      prisma.inquiry.count({ where: { received: { gte: since(168) } } }),
      prisma.contact.count({ where: { mergedInto: null } }),
      prisma.inquiry.count({ where: { delivery: "failed" } }),
    ]);
  const href = (n: number) => "?" + new URLSearchParams({ ...p, page: String(n) });
  return (
    <main className="crm">
      <h1>Sales queue</h1>
      <p>All staff · India time · {contacts} contacts</p>
      {p.error && <p role="alert">{p.error}</p>}
      <nav>
        {[
          ["waiting", "Unanswered", waiting],
          ["late", "Over 24 hours", late],
          ["due", "Follow-ups due", due],
          ["visits", "Visits ahead", visits],
        ].map(([key, label, count]) => (
          <a key={key} href={"?queue=" + key}>
            <strong>{count}</strong>
            {label}
          </a>
        ))}
      </nav>
      {failed > 0 && <p role="alert">{failed} failed email deliveries</p>}
      {owner && (
        <details>
          <summary>Weekly review · last 7 days</summary>
          <p>
            {ontime} inquiries · {week.find((w) => w.status === "converted")?._count ?? 0} converted
            of {week.reduce((a, w) => a + w._count, 0)} opportunities opened
          </p>
          <p>
            {overdue.filter((i) => i.replied && +i.replied - +i.received <= 86400000).length} on
            time of {overdue.length} response deadlines
          </p>
          <a href="/admin/export">Export data →</a>
        </details>
      )}
      <details>
        <summary>+ Record an inquiry</summary>
        <form action={save}>
          <input type="hidden" name="submission" value={crypto.randomUUID()} />
          <input name="name" placeholder="Name" required />
          <input name="phone" placeholder="+ Country code and phone" required />
          <select name="sourcePage" aria-label="Source">
            {["Phone", "Walk-in", "WhatsApp", "Referral", "Offline"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <input name="projectInterest" placeholder="Project" />
          <input name="message" placeholder="Request" />
          <button type="submit" name="action" value="intake">
            Save inquiry
          </button>
        </form>
      </details>
      <section>
        <form>
          <input placeholder="Name, phone, email or ID" name="q" defaultValue={q} />
          <input name="project" placeholder="Project" defaultValue={p.project} />
          <input name="source" placeholder="Source" defaultValue={p.source} />
          <select aria-label="Staff" name="staff" defaultValue={p.staff}>
            <option value="">All staff</option>
            {staff.map((a) => (
              <option value={a.id} key={a.id}>
                {a.name}
              </option>
            ))}
          </select>
          <select name="status" defaultValue={p.status} aria-label="Stage">
            <option value="">All stages</option>
            {LEAD_STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <input type="hidden" name="queue" value={p.queue ?? ""} />
          <button type="submit">Filter</button>
          <a href="?queue=review">Check duplicates</a>
          <a href="/admin/leads">Clear</a>
        </form>
        <h2>
          {total} opportunities · {p.queue || "All"}
        </h2>
        {rows.map((r) => (
          <a className="sale" key={r.id} href={"?id=" + r.id}>
            <span>
              <b>{r.name}</b>
              <small>
                {r.phone} · {r.projectInterest || r.sourcePage}
              </small>
            </span>
            <span>
              {r.status.replaceAll("_", " ")}
              <small>{r.assigned?.name}</small>
            </span>
            <span>
              {r.nextAction || r.outcome}
              <small>{stamp(r.due)}</small>
              {r.inquiries[0] && (
                <em>
                  {+r.inquiries[0].received <= +since(24)
                    ? "Overdue"
                    : +r.inquiries[0].received <= +since(20)
                      ? "Due soon"
                      : "Awaiting reply"}
                </em>
              )}
            </span>
          </a>
        ))}
        {page > 0 && <a href={href(page - 1)}>← Previous </a>}
        {(page + 1) * 25 < total && <a href={href(page + 1)}>Next →</a>}
      </section>
    </main>
  );
}
