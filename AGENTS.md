# Repository Guidelines

## Project Structure & Module Organization
- `src/app/` — Next.js App Router pages, API routes, and global styles. Example: `src/app/api/auth/[...all]/route.ts`.
- `src/lib/` — shared utilities (Prisma client, Better Auth config, client helpers).
- `prisma/` — Prisma schema and migrations. Main schema: `prisma/schema.prisma`.
- `public/` — static assets (SVGs, icons).
- Root config: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `biome.json`, `bun.lock`.

## Build, Test, and Development Commands
- Dev server: `bun dev` (or `npm run dev`) — runs Next.js at `http://localhost:3000`.
- Build: `bun run build` — compiles production build.
- Start: `bun run start` — serves the built app.
- Lint: `bun run lint` — checks code with Biome.
- Format: `bun run format` — applies Biome formatting.
- Prisma (examples): `bunx prisma generate`, `bunx prisma migrate dev` — sync client and DB.

## Coding Style & Naming Conventions
- Language: TypeScript + React (App Router).
- Formatting/Linting: Biome (`biome.json`). Run `bun run lint` and `bun run format` before pushing.
- Indentation: 2 spaces; prefer named exports; PascalCase for components (`DashboardPage`), camelCase for variables/functions, SCREAMING_SNAKE_CASE for env keys.
- Files: use `.tsx` for React, `.ts` for modules; colocate small helpers under `src/lib/`.

## Testing Guidelines
- No test harness is configured yet. If adding tests, prefer Bun’s built‑in test runner or Vitest for unit tests, and Playwright for e2e.
- Name tests next to sources (`file.test.ts`) or under `src/__tests__/`.
- Aim for critical-path coverage (auth flows, DB interactions, API routes).

## Commit & Pull Request Guidelines
- Commits: use Conventional Commits (e.g., `feat: add Google OAuth`, `fix: correct session expiry`). Keep scope focused and messages imperative.
- PRs: include a concise description, linked issue (if any), setup steps, and screenshots for UI changes. Ensure lint/format pass and migrations are included when schema changes.

## Security & Configuration Tips
- Environment: set `DATABASE_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` in `.env`.
- Prisma: run `bunx prisma migrate dev` after schema changes; commit generated migrations.
- Secrets: never commit `.env` or credential files. Use per‑environment variables.

