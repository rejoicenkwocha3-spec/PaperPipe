# Deploying PaperPipe on Hostinger

PaperPipe is a Next.js 15 app with a standard Node server (`server.js`). It needs **Hostinger Node.js hosting** (Business / Cloud web hosting "Node.js Web App", or a VPS). Classic PHP-only shared plans cannot run it.

## 1. One-time Supabase setup
1. Supabase Dashboard > SQL Editor > paste and run `supabase/migration.sql` (tables, Row Level Security, storage bucket, signup trigger).
2. Authentication > URL Configuration: set **Site URL** to your domain and add `https://YOUR-DOMAIN/auth/callback` to Redirect URLs.
3. Copy the **service_role** key (Project Settings > API). It is secret: server environment only.

## 2. Create the app in hPanel
1. hPanel > Websites > Add website > **Node.js Apps** > import from GitHub (`rejoicenkwocha3-spec/PaperPipe`) and pick the branch to deploy.
2. Framework preset: Next.js (or "Other"). Node version: **20 or 22**.
3. Build command: `npm install && npm run build`
4. Start command / entry file: `npm start` (runs `node server.js`; Hostinger supplies `PORT`).
5. Add the environment variables below, then deploy.

## 3. Environment variables
| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | public | Your https domain |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Supabase project |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER/GROWTH/SCALE` | public | Stripe payment links ($47 / $57 / $97) |
| `SUPABASE_SERVICE_ROLE_KEY` | **secret** | Used only by the Stripe webhook |
| `GEMINI_API_KEY` | **secret** | Document processing |
| `GEMINI_MODEL` | optional | Default `gemini-2.5-flash` |
| `STRIPE_WEBHOOK_SECRET` | **secret** | Verifies Stripe webhook signatures |

`NEXT_PUBLIC_*` values are inlined at **build time**: after changing one, rebuild.

## 4. Stripe webhook (required for plans to activate)
Stripe Dashboard > Developers > Webhooks > add endpoint `https://YOUR-DOMAIN/api/stripe/webhook`, events `checkout.session.completed` and `customer.subscription.deleted`. Copy its signing secret into `STRIPE_WEBHOOK_SECRET`. Plans are activated **only** by this signed webhook, never by the browser redirect. The Billing page appends `client_reference_id` (the user's id) to the payment link so the payment is attributed to the right account; the plan is chosen from the paid amount (4700 / 5700 / 9700 cents). The links supplied are Stripe **test** links: replace them with live links for production.

## 5. Domain and SSL
Point the domain at the Node app in hPanel and enable the free SSL certificate.

## 6. Smoke test
Sign up > confirm email > upload a PDF > Process > run a schema > ask a question > Billing.
