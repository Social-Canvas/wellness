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

Not run while signed in: Admin, then Content. An anonymous visit to `/admin` and `/admin/content` redirects to login. No password was reset and Deepa was not signed in.

Google Tag Manager's script still loads before either choice. Declining analytics does not stop `gtm.js`. The container itself must gate tags. That was not changed.

Checked again at 18:53 IST on commit `2ad0a87`. The Reset consent step now says Welcome video and 21 guided meditations. The educational disclaimer and Continue to checkout are still there. No payment was made. `/reset`, `/terms`, and `/refund` were unchanged.
