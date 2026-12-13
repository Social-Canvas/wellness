# Technical handover

Production site: https://elevate-healthsolutions.com. Repo: Social-Canvas/wellness.

Deployed 13 December 2026, 18:41 IST (13:11 UTC). Production commit `23ad75b89457fa5695b8040ba82f7e596773a64a` from pull request 13. Vercel deployment `dpl_BaAssoT4PPHT7hfEpA6Am1Rip3ra` is Ready.

## What is in that release

The earlier branch commits were squashed. They are not separate commits on `main`. The release contains the cookie-banner change, the Reset lesson list, the hardcoded public sentences the editor cannot change, and these docs. Plan-card defaults and `site_content` rows were not edited.

Terms and Refund placeholders stay on production. Commit `27e9882` is a separate pull request. Do not merge it until the client supplies approved copy or explicitly approves taking those pages down. Privacy stays in either case.

No database migration is required for these commits. Do not deploy membership wording from code. The client edits that in Admin, then Content.

## Content save path

`saveSiteContentAction` allows `admin` and `super_admin`. It writes with the service role. The `site_content` table is not writable by the browser role. On save, the `site-content` cache tag is invalidated and `/`, `/about`, `/programs`, `/retreats`, `/nonprofits`, and `/shop` are revalidated. A redeploy is not required for those edits.

## Turnstile

Production was checked on 13 December 2026. Twenty-four environment names exist. These names are absent:

- `TURNSTILE_SITE_KEY`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`

The code uses `TURNSTILE_SITE_KEY` or, if that is empty, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, plus `TURNSTILE_SECRET_KEY`. If either half is missing, forms skip the challenge and keep the honeypot, rate limit, and spam fingerprint.

Dashboard work, done by the account owner:

1. In Cloudflare Turnstile, create a widget for hostname `elevate-healthsolutions.com` (add `www` only if that host also serves the site).
2. Widget mode: Managed. The code does not set a custom action, cData, or pre-clearance. Leave pre-clearance off.
3. In Vercel, project wellness, team social-canvas, Production environment, add `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`. Do not commit the values.
4. Redeploy production so the server picks up the secret.
5. Verify on a logged-out lead or signup form: a human-check widget is visible, a submit without it is rejected, and a completed check submits.

## What not to rotate casually

Stripe webhook secret, Supabase service role, Mux signing key, and Resend key. They live in Vercel. Values are not in this repo.

## Deploy

Push the branch, open a pull request, merge, and let Vercel build. Do not run a second production deploy by hand unless that build fails.
