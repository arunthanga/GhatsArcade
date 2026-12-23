import { execFileSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";
import type { WorkspaceProject } from "vitest/node";
export default function setup(project: WorkspaceProject) {
  const url = project.config.env.DATABASE_URL ?? "";
  const schema = new URL(url).searchParams.get("schema") ?? "";
  if (!/^test_[a-f0-9]{32}$/.test(schema)) throw Error("Expected temporary schema");
  execFileSync(process.execPath, ["node_modules/prisma/build/index.js", "migrate", "deploy"], {
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: url },
  });
  return async () => {
    const db = new PrismaClient({ datasourceUrl: url });
    try {
      await db.$executeRawUnsafe('DROP SCHEMA "' + schema + '" CASCADE');
    } finally {
      await db.$disconnect();
    }
  };
}
