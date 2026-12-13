# QA and acceptance

Production was checked on 13 December 2026, 18:41 IST (13:11 UTC), commit `23ad75b`.

## Checked on production

1. The cookie banner has no mention of a tag manager or a missing setup step. Essential only and Allow analytics still dismiss it.
2. `/terms` and `/refund` still show the placeholder that approved copy is not on file. That is expected for this release. Privacy still loads. The footer still says the content is educational and not medical advice.
3. Checkout still shows that same educational disclaimer. It never linked to Terms or Refunds, so those links are not missing from checkout.
4. `/live-breathwork` has no catalog amount and no Stripe approval sentence. With no session scheduled, it says no upcoming trial session is open.
5. `/reset` lists the Welcome video and the 21 guided meditations, and does not list a journal, grocery list, quiz, or a three-month limit.
6. Signup is name, email, and password. `/certificate` stays a 404.
7. Deepa can open Admin, then Content, and Admin, then Recorded Sessions.
8. Plan cards still show the current live-class lines until someone edits them in Admin, then Content.

## Already true in production data, unchanged by this close

- 0 orders, 1 complimentary subscription, no paid subscription.
- 44 flagged retreat leads. One later unflagged retreat lead was not deleted.
- 22 Reset lessons published with playback. Four recorded sessions published.

## Production smoke test, 13 December 2026, 18:45 IST

Pass: cookie banner text, Essential only and Allow analytics (localStorage `elevate_cookie_choice` is `essential` or `analytics`; banner stays dismissed on reload; dataLayer `cookie_consent` is denied or granted). Pass: `/reset` included list. Pass: `/live-breathwork` unavailable state with no amount. Pass: `/certificate` 404. Pass: `/terms` and `/refund` still show the placeholders. Pass: login and forgot-password load. Pass: Reset checkout consent opens and was not submitted. Pass: phone-width `/reset`, `/programs`, and the cookie banner do not overflow.

Not run while signed in during that smoke test: Admin, then Content. An anonymous visit to `/admin` and `/admin/content` redirects to login. No password was reset and Deepa was not signed in.

Google Tag Manager's script still loads before either choice. Declining analytics does not stop `gtm.js`. The container itself must gate tags. That was not changed.

Checked again at 18:53 IST (13:23 UTC) on commit `2ad0a87`. The Reset consent step now says Welcome video and 21 guided meditations. The educational disclaimer and Continue to checkout are still there. No payment was made. `/reset`, `/terms`, and `/refund` were unchanged.

## Signed-in playback, 13 December 2026, 19:36 IST (14:06 UTC)

A later read-only pass, with the operator signed in by hand, confirmed actual playback. The playhead (`currentTime`) moved forward on every item below. Each page and each playback-token request returned HTTP 200. Token lifetime was 15 minutes. No token was stored.

| Item | Duration | Playhead |
|---|---|---|
| Visualization | 2515 s (about 42 min), picture 640×360 | 0 → about 2.98 s |
| Trauma Healing | 2982 s | 0 → about 2.97 s |
| Manifestation Breathwork | 1493 s | 0 → about 2.98 s |
| Inner Child Healing | 2434 s | 0 → about 2.97 s |
| All 22 Reset lessons, including Welcome | Welcome 83 s, picture 1280×720 | moved forward on every lesson |

Visualization is a real video. The playhead advanced and a picture decoded at 640×360.

"Preparing video..." on Welcome is the player's loading state while it waits for the signed playback token. The earlier screenshot caught that wait. After the token returned, Welcome played. It is the normal initialisation, not a missing asset and not a defect.

Some later Reset lessons resumed a few seconds in because that account had already watched them. Time still moved forward from there.

## Releases these checks sit on

| Release | Commit | When |
|---|---|---|
| Pull request 13, public copy | `23ad75b` | Production Ready 13 Dec 2026, 18:41 IST (13:11 UTC). Vercel `dpl_BaAssoT4PPHT7hfEpA6Am1Rip3ra`. |
| Pull request 15, docs | `952f2d8` | 18:46 IST (13:16 UTC). |
| Pull request 16, Reset checkout text | `2ad0a87` | Production Ready 18:53 IST (13:23 UTC). |
| Pull request 17, docs | `4b1d350` | 18:55 IST (13:25 UTC). |
| Pull request 18, docs | `2d5f8b3` | 19:03 IST (13:33 UTC). |

Pull request 14 stays open. It is the held Terms and Refund removal. It was not part of these checks, and the placeholders were still on production.

## How the checks were run

Playwright is not a dependency of this repository. Both passes ran from a temporary directory, outside the repo, using a local Playwright install and the machine's Chrome.

- Public pages ran from that temporary directory and did not sign in.
- The playback pass opened a headed Chrome window. The operator signed in by hand. The script only read pages and the playhead.
- Nothing was saved, published, deleted, uploaded, or created. Checkout stopped on the consent step. No order was placed.
- The reusable scripts stay on the developer's machine at `~/elevate-handover-evidence/scripts/` (`public.mjs` and `run.mjs`). They are not committed.

## Still outside this acceptance

Completed behaviour is listed above. These remain client-managed content, external setup, or open inputs. The tracker separates them in full.

- Membership plan copy and FAQ 3 and FAQ 4: Admin, then Content. Still the live-class wording until the client saves a replacement.
- Stored 7-Day Reset product description: Admin, then Products. Checkout already shows the lesson list.
- Turnstile keys and the Cloudflare widget, and GTM Consent Initialization.
- Stripe in Deepa's account. GitHub, Vercel, and Supabase on pm.socialcanvas@gmail.com. Meta. GoDaddy DNS.
- Terms and Refund copy, or approval to merge pull request 14. Reset journal, grocery list, and quiz files. Trial Zoom. The Activate Money Mindset publish decision. A three-month expiry, which is not built.
