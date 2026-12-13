# Infrastructure register

Checked 13 December 2026. No secrets. No transfers in this close.

| Service | Purpose | Ownership | Handover note |
|---|---|---|---|
| GitHub `Social-Canvas/wellness` | Source code | Associated with pm.socialcanvas@gmail.com | Not transferred. |
| Vercel team social-canvas, project wellness | Hosting and environment variables | Associated with pm.socialcanvas@gmail.com | Hobby plan cannot add members. Not transferred. |
| Supabase project Elevate | Database and sign-in | Associated with pm.socialcanvas@gmail.com | Not transferred. App Admin does not require a Supabase login. |
| Stripe | Payments | Deepa's account. The developer is a team member, not the owner. | Not transferred. Do not describe this account as developer-owned. |
| Mux | Video playback | Not re-verified in this close | Uploads from Admin use the existing integration. |
| Resend | Transactional email | Not re-verified | Receipts and password reset. |
| GoDaddy DNS | Domain DNS | Client or their registrar contact | Not changed. |
| Microsoft 365 | Business mail | Client tenant | Not changed. |
| Google Tag Manager `GTM-54JKK6HG` | Tags | Not re-verified | Consent tag inside GTM is separate from the on-site banner. |
| Cloudflare Turnstile | Bot check on signup and enquiry forms | Not configured. Rechecked 13 Dec 2026, 19:56 IST (14:26 UTC). No Cloudflare login on the developer machine. Vercel production still has no Turnstile variables. | Create a Managed widget for `elevate-healthsolutions.com` only (`www` redirects to the apex), pre-clearance off, then set `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` on Vercel Production and redeploy that production deployment. Steps are in the technical handover. |
| Meta | Ads | Not connected | Out of this close. |

App roles are separate from these accounts. Deepa is Admin in the app. Both Ritika emails are Super Admin in the app.
