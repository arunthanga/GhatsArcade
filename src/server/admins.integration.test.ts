import { readFileSync } from "node:fs";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { auth } from "@/lib/auth";
import { AuthorizationError, NotFoundError } from "@/lib/errors";
import { isValidOwnerCount } from "@/lib/roles";
import { prisma, resetDb } from "../../tests/helpers/db";
import { createAdminUser, createOwner } from "../../tests/helpers/factories";
import { createAdmin, deleteAdmin, listAdmins } from "./admins";

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("createAdmin", () => {
  it("signs in a credential account and revokes its session on logout", async () => {
    const email = "staff@example.com",
      password = "test-credential-only";
    await createAdmin({ actorRole: "OWNER", name: "Staff", email, password });
    const response = await auth.api.signInEmail({ body: { email, password }, asResponse: true });
    expect(response.status).toBe(200);
    const cookie = response.headers
      .getSetCookie()
      .map((v) => v.split(";")[0])
      .join("; ");
    const headers = new Headers({ cookie, origin: "http://localhost:3000" });
    expect((await auth.api.getSession({ headers }))?.user).toMatchObject({
      email,
      role: "ADMIN",
      isActive: true,
    });
    await auth.api.signOut({ headers });
    expect(await auth.api.getSession({ headers })).toBeNull();
  });
  it("migrates legacy email-based Owner credentials without resetting the password", async () => {
    const email = "owner@example.com";
    const password = "fixture-password";
    const owner = await prisma.user.create({
      data: {
        email,
        name: "Owner",
        role: "OWNER",
        emailVerified: true,
        accounts: {
          create: {
            providerId: "credential",
            accountId: email,
            password: await (await auth.$context).password.hash(password),
          },
        },
      },
    });
    const sql = readFileSync("prisma/sqlite-history/0002_credential_ids/migration.sql", "utf8");
    for (const statement of sql.split(";"))
      if (statement.trim()) await prisma.$executeRawUnsafe(statement);
    const result = await auth.api.signInEmail({ body: { email, password } });
    expect(result.user.id).toBe(owner.id);
  });
  it("lets the Owner create an Admin that persists with role ADMIN + a credential account", async () => {
    await createOwner();

    const created = await createAdmin({
      actorRole: "OWNER",
      email: "newadmin@example.com",
      password: "a-strong-password",
      name: "New Admin",
    });

    expect(created.role).toBe("ADMIN");

    const persisted = await prisma.user.findUnique({
      where: { id: created.id },
      include: { accounts: true },
    });
    expect(persisted?.role).toBe("ADMIN");
    expect(persisted?.accounts.some((a) => a.providerId === "credential")).toBe(true);

    // The single-Owner invariant still holds: creating admins never adds an Owner.
    const ownerCount = await prisma.user.count({ where: { role: "OWNER" } });
    expect(isValidOwnerCount(ownerCount)).toBe(true);
  });

  it("blocks a non-Owner (Admin) caller", async () => {
    await expect(
      createAdmin({
        actorRole: "ADMIN",
        email: "x@example.com",
        password: "pw-12345678",
        name: "X",
      }),
    ).rejects.toBeInstanceOf(AuthorizationError);

    expect(await prisma.user.count()).toBe(0);
  });
});

describe("deleteAdmin", () => {
  it("lets the Owner delete an Admin", async () => {
    await createOwner();
    const admin = await createAdminUser({ email: "todelete@example.com" });

    await deleteAdmin({ actorRole: "OWNER", targetUserId: admin.id });

    expect(await prisma.user.findUnique({ where: { id: admin.id } })).toBeNull();
  });

  it("never deletes the Owner account", async () => {
    const owner = await createOwner();

    await expect(
      deleteAdmin({ actorRole: "OWNER", targetUserId: owner.id }),
    ).rejects.toBeInstanceOf(AuthorizationError);

    expect(await prisma.user.findUnique({ where: { id: owner.id } })).not.toBeNull();
  });

  it("throws NotFoundError for a missing user", async () => {
    await createOwner();
    await expect(
      deleteAdmin({ actorRole: "OWNER", targetUserId: "does-not-exist" }),
    ).rejects.toBeInstanceOf(NotFoundError);
  });
});

describe("listAdmins", () => {
  it("returns only Admin accounts, not the Owner", async () => {
    await createOwner();
    await createAdminUser({ email: "a1@example.com" });
    await createAdminUser({ email: "a2@example.com" });

    const admins = await listAdmins();
    expect(admins).toHaveLength(2);
    expect(admins.every((a) => a.role === "ADMIN")).toBe(true);
  });
});
