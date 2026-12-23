import { randomUUID } from "node:crypto";
import { resolve } from "node:path";
import { defineConfig } from "vitest/config";

const testUrl = new URL(
  process.env.TEST_DATABASE_URL ?? "postgresql://postgres@127.0.0.1:55437/postgres",
);
testUrl.searchParams.set("schema", "test_" + randomUUID().replaceAll("-", ""));
export default defineConfig({
  resolve: {
    alias: { "@": resolve(__dirname, "./src") },
  },
  test: {
    environment: "node",
    globals: true,
    include: ["src/**/*.integration.test.ts", "tests/**/*.integration.test.ts"],
    globalSetup: ["./tests/helpers/global-setup.ts"],
    env: {
      NODE_ENV: "test",
      DATABASE_URL: testUrl.href,
      BETTER_AUTH_SECRET: "integration-test-secret-for-local-use-only",
      BETTER_AUTH_URL: "http://localhost:3000",
      NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
    },
    // Integration tests share one DB; avoid cross-file parallelism races.
    fileParallelism: false,
  },
});
