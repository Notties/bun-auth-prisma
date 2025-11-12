A minimal Next.js (App Router) starter using Better Auth and Prisma with PostgreSQL. It includes email/password and Google OAuth, a Prisma schema, and middleware-based redirects for protected pages.

### Features
- Next.js 16 App Router with TypeScript
- Better Auth (email/password + Google)
- Prisma ORM with PostgreSQL
- Tailwind CSS (v4 via PostCSS)
- Middleware redirects for auth-protected routes

### Quick Start
1) Install dependencies
```bash
bun install # or: npm install
```

2) Configure environment variables (create a .env in project root)
```env
DATABASE_URL="postgresql://user:password@host:5432/dbname"
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
```

3) Generate client and run migrations
```bash
bunx prisma generate
bunx prisma migrate dev
```

4) Run the app
```bash
bun dev # open http://localhost:3000
```

### Scripts
- `dev` — start Next.js dev server
- `build` — production build
- `start` — run built app
- `lint` — check with Biome
- `format` — format code with Biome

Use `bun run <script>` or `npm run <script>`.

### Auth & Routes
- API handler: `src/app/api/auth/[...all]/route.ts` (Better Auth)
- Server config: `src/lib/auth.ts`
- Client helpers: `src/lib/auth-client.ts`
- Redirects: `src/proxy.ts`
  - Blocks `/dashboard` when not logged in (redirects to `/sign-in?next=...`).
  - Redirects signed-in users away from `/sign-in` and `/sign-up` to `/dashboard`.

### Project Structure
- `src/app/` — pages, API routes, global styles
- `src/lib/` — auth and prisma utilities
- `prisma/` — Prisma schema and migrations
- `public/` — static assets

### Deploy Notes
- Set required env vars in your platform (DATABASE_URL, Google OAuth creds)
- Run `prisma migrate deploy` before `next start`
