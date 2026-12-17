# PaperPipe

Turn PDFs, scans, forms and tables into structured data. Next.js 15 + React 19 + TypeScript + Tailwind + Supabase + Gemini.

## What is implemented
- **Public site**: home (ticker, hero, formats strip, feature panels, stats, why, how-it-works, platform, solutions, pricing, resources, FAQ, CTA), product pages (Parse / Extract / Ask / Export), solutions (5 industries), pricing + comparison, about, resources (5 articles), docs, security, contact (persisted to Supabase), terms, privacy. Header has "Sign in" and "Get Started"; no demo or mock-up sections.
- **Auth**: sign up, sign in, sign out, password reset, protected `/app` routes (middleware), open-redirect-safe callback.
- **Workspace** (`/app`): overview, documents (upload to private Storage, page counting, Gemini parse to Markdown), document detail (extract with schema, ask questions, download), schemas (builder + templates, per-plan limits), extractions (+CSV export), usage (monthly credits, chart, activity), billing (Stripe payment links + payment history), settings.
- **Data**: `supabase/migration.sql` (RLS on every table, private bucket).
- **Payments**: Stripe payment links, plan activated only through the signature-verified webhook.

## Run locally
```
cp .env.example .env.local   # fill in values
npm install && npm run dev
```
Run `supabase/migration.sql` in the Supabase SQL editor first. Deployment: see `DEPLOY_HOSTINGER.md`.

## Known limitations (honest status)
- Not yet run against a live database: the migration must be applied and `GEMINI_API_KEY` / `SUPABASE_SERVICE_ROLE_KEY` / `STRIPE_WEBHOOK_SECRET` supplied before upload, AI and billing flows can be exercised.
- Reference audit: palette and Inter Tight font were taken from the reference's own CSS tokens, and the homepage copy structure from its HTML. Its other pages were not screenshot-compared, so product/solution/pricing page layouts are interpreted. Its `/demos`, logo strip and parser-comparison mock-ups were deliberately left out (per brief). No fabricated customer claims or benchmark numbers are used.
- Parsed Markdown is shown as plain text (no HTML rendering, avoiding XSS).
- Webhook delivery (Growth/Scale) is built and SSRF-guarded but untested against a live endpoint.
- Cancelling a subscription is handled via Stripe; there is no in-app portal.
