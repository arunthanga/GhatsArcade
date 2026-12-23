// Read-only source. Use a consistent, offline copy from the old deployment.
import { DatabaseSync } from "node:sqlite";
import { Prisma, PrismaClient } from "@prisma/client";

const source = new DatabaseSync(process.argv[2], { readOnly: true });
const db = new PrismaClient();
const tables = [
  "User",
  "Account",
  "Project",
  "ProjectPhoto",
  "Plot",
  "Listing",
  "ListingPhoto",
  "BlogPost",
  "Event",
  "EventPhoto",
  "Testimonial",
  "HorticultureLog",
  "LeadMagnetAsset",
  "Lead",
  "FollowUpNote",
];
if (source.prepare("PRAGMA integrity_check").get().integrity_check !== "ok")
  throw Error("Source failed integrity check");
try {
  await db.$transaction(
    async (tx) => {
      for (const table of [
        ...tables,
        "Inquiry",
        "Contact",
        "Activity",
        "Session",
        "Verification",
      ]) {
        if (await tx[table[0].toLowerCase() + table.slice(1)].count())
          throw Error("Target must be empty");
      }
      let owner;
      for (const table of tables) {
        const model = Prisma.dmmf.datamodel.models.find((m) => m.name === table);
        const delegate = tx[table[0].toLowerCase() + table.slice(1)];
        const rows = source.prepare('SELECT * FROM "' + table + '"').all();
        for (const row of rows) {
          for (const f of model.fields) {
            const v = row[f.name];
            if (f.type === "Json" && v == null) delete row[f.name];
            if (v == null) continue;
            if (f.type === "Boolean") row[f.name] = Boolean(v);
            if (f.type === "DateTime") row[f.name] = new Date(v);
            if (f.type === "Json") row[f.name] = JSON.parse(String(v));
          }
          if (table === "User") {
            row.email = row.email.trim().toLowerCase();
            if (row.banned) row.isActive = false;
            if (row.role === "OWNER" && row.isActive) owner = row.id;
          }
          if (table === "Account" && row.providerId === "credential") row.accountId = row.userId;
          if (table === "Lead") {
            const digits = row.phone.replace(/\D/g, "");
            const phone =
              "+" + (digits.length === 10 && !row.phone.startsWith("+") ? "91" : "") + digits;
            const contact = await tx.contact.create({
              data: { name: row.name, email: row.email, phone, review: true },
            });
            row.contactId = contact.id;
            row.assignedId = owner;
            if (["converted", "lost"].includes(row.status)) {
              row.closed = row.updatedAt;
              row.nextAction = null;
            } else row.due = new Date();
          }
          await delegate.create({ data: row });
          if (table === "Lead")
            await tx.inquiry.create({
              data: {
                leadId: row.id,
                submission: "legacy-" + row.id,
                source: row.sourcePage || "Legacy",
                payload: JSON.parse(JSON.stringify(row)),
                received: row.createdAt,
                delivery: "legacy",
              },
            });
        }
        if ((await delegate.count()) !== rows.length) throw Error("Count mismatch for " + table);
        console.log(table, rows.length);
      }
      if (!owner) throw Error("Missing active Owner");
    },
    { timeout: 600000 },
  );
} finally {
  source.close();
  await db.$disconnect();
}
