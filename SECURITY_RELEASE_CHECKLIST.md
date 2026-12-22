# BARAKA — production security and scale checklist

This repository now contains application-side safeguards. The external provider settings below still need to be enabled in the owner's Cloudflare and Supabase accounts.

## 1. Cloudflare Turnstile + Supabase Auth

1. Create a Turnstile widget in Cloudflare and allow the production domain. During local testing, allow the local development host too.
2. Add the **Site Key** as the GitHub Actions repository variable `VITE_TURNSTILE_SITE_KEY`. It is public and is embedded in the frontend build.
3. In Supabase Dashboard, open **Authentication → Bot and Abuse Protection**, enable CAPTCHA, select **Cloudflare Turnstile**, and enter the Turnstile **Secret Key**. Never put the Secret Key in Vite variables, browser code, or Git.
4. Add `VITE_TURNSTILE_SITE_KEY` to the environment variables of the production frontend host and rebuild.
5. Confirm that both registration and password sign-in show the widget and that Supabase rejects calls without a valid token.

If no Site Key is configured, the UI does not render Turnstile. Do not enable mandatory CAPTCHA in Supabase until the frontend Site Key is configured.

## 2. Supabase Auth limits

In **Authentication → Rate Limits**, review the project's actual plan limits and set limits to match the expected SMS provider capacity. The default SMS limit is commonly 30 messages/hour; do not set a limit above the SMS provider's quota or budget. Keep the per-phone resend cooldown enabled. Monitor 429 responses and SMS spend after launch.

## 3. Database migrations

Run these SQL files in order in the Supabase SQL Editor:

1. `supabase/migrations/202612220001_baraka_initial_schema.sql`
2. `supabase/migrations/202612220002_rate_limits_and_indexes.sql`
3. `supabase/migrations/202612230003_moderation_and_price_freshness.sql`

The third migration has not been run against any database yet: try it on a staging project first. It closes ways around moderation (inserting an already approved review, renaming an approved business, a customer moving a booking from confirmed back to new), lets a business update price and stock without going offline, and records when the price was last confirmed. The site needs it for quick price updates. After running it, confirm that a customer account cannot insert a review with `moderation_status='approved'`, and that changing only the price keeps an approved listing visible.

The second migration adds per-authenticated-user insert limits for bookings, roadside-help requests, reviews, reports, listings, and branches. It also creates indexes used by common catalogue and account reads. These database protections are not active until the migrations are executed successfully in the live Supabase project.

## 4. Hosting

GitHub Pages is retained for the existing preview. For a production business platform, create a Cloudflare Pages project connected to this repository with:

- Build command: `npm run build`
- Build output directory: `dist`
- Environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_TURNSTILE_SITE_KEY`
- Do not set `GITHUB_PAGES=true` on Cloudflare Pages; the Vite build then uses the root path.

The `public/_headers` and `public/_redirects` files are included for Cloudflare Pages. They do not change the current GitHub Pages deployment.

After the production domain is active, enable Cloudflare's DDoS protection and managed WAF rules. Add rate-limiting rules for repeated requests to the app's authentication and API paths, taking care not to block normal shared mobile carrier IPs. Direct browser requests to the Supabase project still need Supabase Auth CAPTCHA, Auth rate limits, and RLS; a Cloudflare Pages frontend alone does not put Cloudflare in front of the Supabase API.

## 5. Launch checks

- Verify Supabase migrations and RLS policies in the live project.
- Test consumer and provider signup, SMS verification, sign-in, booking, help request, listing creation, and image upload.
- Run k6 or another load test against a staging project first. Simulate gradual ramp-up and a short burst; do not run load tests against production without an agreed capacity window.
- Observe database CPU, memory, active connections, API latency, Auth 429/5xx responses, SMS usage, and storage egress.
- Configure and test automated database backups/PITR according to the selected Supabase plan.

## Important boundaries

The per-user database counters are abuse controls for authenticated writes, not a substitute for IP-based edge rate limiting or DDoS mitigation. A 5,000-user launch is not certified by a successful frontend build. Hosting, Supabase plan capacity, Auth/SMS limits, CAPTCHA secrets, migrations, and a staging load test must all be verified before calling the platform production-ready.
