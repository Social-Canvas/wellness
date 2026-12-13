# Technical handover

Production site: https://elevate-healthsolutions.com. Repo: Social-Canvas/wellness.

Deployed 13 December 2026, 18:41 IST (13:11 UTC). Production commit `23ad75b89457fa5695b8040ba82f7e596773a64a` from pull request 13. Vercel deployment `dpl_BaAssoT4PPHT7hfEpA6Am1Rip3ra` is Ready.

Later the same day:

- Pull request 15, commit `952f2d826d53752a54ebcdfaf66a8b86a94792da`, 18:46 IST (13:16 UTC). Docs only.
- Pull request 16, commit `2ad0a87a52bba77a8ee3e2b8d8ddd7f57314d7b4`, production ready 18:53 IST (13:23 UTC). Reset checkout text.
- Pull request 17, commit `4b1d350b22106791d86ec40dd9c060f979ee0a6f`, 18:55 IST (13:25 UTC). Docs only.
- Pull request 18, commit `2d5f8b32bdd815ca20ae4dbaf78fb2f3e262e8eb`, 19:03 IST (13:33 UTC). Docs only.
- Pull request 19, commit `c64bf8328b48954b24db1d80df2eb5af41bcf931`, merged 19:47 IST (14:17 UTC). Docs and inspected screenshots. This is the production commit to redeploy when Turnstile keys are added.

## What pull request 13 contains

The earlier branch commits were squashed. They are not separate commits on `main`. The release contains the cookie-banner change, the Reset lesson list, the hardcoded public sentences the editor cannot change, and these docs. Plan-card defaults and `site_content` rows were not edited.

Terms and Refund placeholders stay on production. Pull request 14 holds commit `27e9882` and is not merged. Do not merge it until the client supplies approved copy or explicitly approves taking those pages down. Privacy stays in either case.

No database migration is required for these commits. Do not deploy membership wording from code. The client edits that in Admin, then Content.

## Content save path

`saveSiteContentAction` allows `admin` and `super_admin`. It writes with the service role. The `site_content` table is not writable by the browser role. On save, the `site-content` cache tag is invalidated and `/`, `/about`, `/programs`, `/retreats`, `/nonprofits`, and `/shop` are revalidated. A redeploy is not required for those edits.

## Turnstile

Rechecked 13 December 2026, 19:56 IST (14:26 UTC). Still off. Production HTML for `/signup` contains no Turnstile script and no site key. Vercel production still has 24 environment names, and these three are absent:

- `TURNSTILE_SITE_KEY`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`

The server reads `TURNSTILE_SITE_KEY`, and uses `NEXT_PUBLIC_TURNSTILE_SITE_KEY` only when that first name is empty. It also requires `TURNSTILE_SECRET_KEY`. The layout passes the site key into the widget, so the public fallback name is not needed once `TURNSTILE_SITE_KEY` is set. If either half is missing, forms skip the challenge and keep the honeypot, rate limit, and spam fingerprint.

The developer machine can deploy Vercel project wellness. It has no Cloudflare API token, no Wrangler login, and no Cloudflare dashboard session. The widget has to be created by someone who can open the Cloudflare account. DNS stays at GoDaddy. `www.elevate-healthsolutions.com` returns 308 to `https://elevate-healthsolutions.com/`, so the widget hostname is the apex only.

Do this in the Cloudflare dashboard. Do not put the secret in git, chat, or a screenshot.

1. Sign in at https://dash.cloudflare.com/ on the account that should own the widget. The domain does not have to be on Cloudflare.
2. Open Turnstile and choose Add widget.
3. Widget name: Elevate production.
4. Hostname: `elevate-healthsolutions.com`. Do not add `www`.
5. Widget mode: Managed. Leave pre-clearance off. Do not set a custom action or cData.
6. Create the widget. Cloudflare shows a site key and a secret key.

Then paste those values in Vercel, team social-canvas, project wellness, Production only: https://vercel.com/social-canvas/wellness/settings/environment-variables

7. Add `TURNSTILE_SITE_KEY` and set it to the site key.
8. Add `TURNSTILE_SECRET_KEY` and set it to the secret key.
9. Do not add `NEXT_PUBLIC_TURNSTILE_SITE_KEY`. Do not change any other variable. Do not add these names to Preview or Development for this step.
10. Redeploy the current production deployment (commit `c64bf83`, pull request 19). A new variable is not visible to the running deployment until that redeploy. Do not change application code.

The widget is rendered on these logged-out forms: `/signup`, `/retreats`, `/vip`, `/free-taster`, `/private-events`, and `/private-events?intent=nonprofit-partnership`. After the redeploy, a visit should show the human-check widget. A submit with no token, or with a fake token, is rejected with "Please confirm you are human and try again." Stop before a real signup or enquiry so production does not gain a new account or lead.

## What not to rotate casually

Stripe webhook secret, Supabase service role, Mux signing key, and Resend key. They live in Vercel. Values are not in this repo.

## Deploy

Push the branch, open a pull request, merge, and let Vercel build. Do not run a second production deploy by hand unless that build fails.
