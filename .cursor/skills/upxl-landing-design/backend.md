# Backend — Waitlist, Auth, Admin

Reference for Prisma, API routes, and internal dashboard work.

---

## Database (Prisma 6 + Neon)

**Models:** `AdminUser` (credentials admin), `WaitlistSignup` (email + optional profile)

**Scripts:**
```bash
npm run db:migrate   # dotenv -e .env.local
npm run db:seed      # upserts AdminUser from ADMIN_EMAIL/PASSWORD
```

Config: `prisma.config.ts` (not `package.json#prisma`). Env in `.env.local`.

Use Neon **pooled** `DATABASE_URL` for Vercel.

---

## Public Waitlist API

| Route | Behavior |
|-------|----------|
| `POST /api/waitlist` | Zod validate, honeypot (`website`), IP rate limit, return `{ profileToken }` |
| `PATCH /api/waitlist/profile` | `profileToken` required; sets `profileCompletedAt` on save or skip |

Schemas: `lib/waitlist/schemas.ts` · Options: `lib/waitlist/options.ts`

Duplicate email: friendly response, still returns token (no profile leak).

---

## Auth

- `auth.ts` — NextAuth v5 credentials, JWT session
- `proxy.ts` — guards `/internal/*` except `/internal/login`
- API routes must call `auth()` independently (proxy does not cover `/api`)

---

## Admin Dashboard (`/internal`)

**Queries:** `lib/internal/queries.ts`
- `getDashboardStats()` — totals, completion %, last 7 days, source bars, top niche
- `getSignups(filters)` — paginated table (25/page)
- `getSignupsForExport(filters)` — all matches for CSV
- `buildSignupWhere(filters)` — shared filter logic

**Filters (URL params):** `q`, `niche`, `source`, `profile`, `status`, `from`, `to`, `page`

**Export:** `GET /api/internal/export` — UTF-8 BOM CSV, respects filters, session required.

**UI:** `components/internal/` — `StatsGrid`, `SignupsFilters`, `SignupsTable`, `ExportButton`, `InternalHeader` (theme toggle + sign out)

---

## Deploy Checklist (Vercel)

1. Set env vars: `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
2. Run `prisma migrate deploy` in CI (not `migrate dev`)
3. `prisma generate` runs in build script
4. Seed admin once against production DB

---

## Security Notes

- Never expose `profileToken` in admin UI or export
- Honeypot: read actual `website` field value from form, not hardcoded `""`
- `useSearchParams` client components need `Suspense` boundary
