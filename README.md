# Aurex Advisors

Premium strategic advisory marketing site with a light CMS (Insights + leads).

## Stack

- React Router 7 (SSR)
- React 19 + Vite
- Tailwind CSS v4
- Prisma + PostgreSQL (Neon-compatible)
- Resend (contact notifications)
- Deploy targets: **Vercel** (primary) or Cloudflare Workers

## Local development

```bash
cp .env.example .env
npm install
npm run db:push
npm run db:seed
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) (redirects to `/en`).

Admin: `/admin/login` using `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`.

## Locales

- `/en/...` English (content live)
- `/ar/...` Arabic shell + RTL; missing copy falls back to English

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Node SSR dev server |
| `npm run build` | Production Node build |
| `npm run build:vercel` | Production build with Vercel preset (local check) |
| `npm run build:cloudflare` | Worker build |
| `npm run preview` | Local Cloudflare preview (`wrangler dev`) |
| `npm run deploy` | Deploy Worker to Cloudflare (requires `wrangler login`) |
| `npm run db:push` | Push Prisma schema |
| `npm run db:seed` | Seed admin + sample insight |

## Deploy: Vercel

1. Commit and push this repo to GitHub.
2. Create a Neon (or Postgres) database. Copy the connection string.
3. Locally (or CI once): set `DATABASE_URL`, then run `npm run db:push && npm run db:seed`.
4. In [Vercel](https://vercel.com): **Add New Project** → import the GitHub repo.
5. Framework preset: **React Router**. Node.js version: **22.x** (see `.nvmrc`).
6. Build command can stay `npm run build` (Vercel sets `VERCEL=1`, which enables the Vercel preset).
7. Add environment variables:

| Variable | Notes |
|----------|--------|
| `DATABASE_URL` | Neon/Postgres URL (pooled Neon URL preferred) |
| `SESSION_SECRET` | Long random string (required in production) |
| `SITE_URL` | Production origin, e.g. `https://your-domain.vercel.app` |
| `RESEND_API_KEY` | Optional; without it contact emails are skipped |
| `RESEND_FROM_EMAIL` | Verified sender, e.g. `Aurex Advisors <noreply@yourdomain.com>` |
| `LEAD_NOTIFICATION_EMAIL` | Inbox for new enquiries |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Used by seed only; not required at runtime after seed |

8. Deploy. After the first production URL is known, set `SITE_URL` to that URL (or custom domain) and redeploy so sitemap/robots/SEO are correct.

Local dry-run of the Vercel build:

```bash
npm run build:vercel
```

## Deploy: Cloudflare (optional)

1. Set secrets in Cloudflare: `DATABASE_URL`, `SESSION_SECRET`, `SITE_URL`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `LEAD_NOTIFICATION_EMAIL`.
2. Point Neon (or Postgres) at `DATABASE_URL`, then `npm run db:push && npm run db:seed`.
3. `npm run build:cloudflare && npm run deploy`.
