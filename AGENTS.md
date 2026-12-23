# AGENTS.md

## Cursor Cloud specific instructions

### What this is
`ghats-arcade` — a single Next.js (App Router) app: a public marketing/lead-gen
website (`src/app/(public)/`) plus an admin/CRM (`src/app/admin/`, `src/app/api/`).
Storage uses PostgreSQL via Prisma. Auth is
Better Auth (in-app, no external service). Everything runs in one Next process on
port 3000. See `README.md` and `requirements.md` for product detail.

### Standard commands (see `package.json` scripts)
- Run dev: `pnpm dev` (http://localhost:3000)
- Lint/format check: `pnpm check` (or `pnpm lint`); typecheck: `pnpm typecheck`
- Tests: `pnpm test:run` (unit/component/integration), `pnpm test:integration` (DB-backed only)
- Build: `pnpm build`
- DB (local dev): `pnpm prisma migrate deploy` then `pnpm prisma db seed`

### Non-obvious gotchas
- Node 24, Next 16, Better Auth with app-owned roles, Prisma 6. Keep migrations in prisma/migrations.
- **pnpm is `9.15.9` via the `packageManager` field** (corepack). A one-time
  `node_modules` purge prompt appears only when switching pnpm majors; on a warm
  snapshot `pnpm install` runs non-interactively.
- **`pnpm.onlyBuiltDependencies`** in `package.json` lets `sharp`/`prisma`/`esbuild`/
  `msw` run their install scripts non-interactively. Do not run `pnpm approve-builds`
  (interactive).
- Set TEST_DATABASE_URL to a disposable PostgreSQL database. The suite creates and removes an isolated schema. See DEPLOY.md for production.
