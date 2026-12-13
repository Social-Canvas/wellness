# Admin guide

Screenshots in this guide were taken on production on 13 December 2026. Each picture was checked before it was added. Signed-in names, Stripe price identifiers, and video playback identifiers are hidden. The live admin screens are the source of truth if a label has moved since these pictures.

## 1. Sign in

1. Open https://elevate-healthsolutions.com/login.
2. Enter your own email and password.
3. Choose Sign in.

![Sign-in page with empty email and password fields](./images/login-desktop.png)

Deepa Pattani (allenpharmacist@gmail.com) is already Admin. Both Ritika emails are Super Admin. There is no shared password.

## 2. Forgot password

1. On the sign-in page, choose Forgot password.
2. Enter the account email.
3. Choose Send reset link.
4. Use the link in that email. Password reset stays in Supabase Auth.

![Forgot-password page](./images/forgot-password-desktop.png)

## 3. Admin home

1. After sign-in, open Admin.
2. The dashboard shows customer, purchase, and membership counts.
3. Download CSV or Download Excel exports the filtered view.

![Admin dashboard with sales and membership totals](./images/admin-home.png)

The number beside Leads in the sidebar is a count. This guide does not include the leads list.

## 4. Edit membership wording

Admin and Super Admin can both do this. Members cannot.

1. Open Admin, then Content.
2. Open the Membership copy section.
3. Edit Core description, Core benefits, Gold description, Gold benefits, Platinum description, and Platinum benefits.
4. Benefits are one item per line.
5. Choose Save content.

![Membership copy fields open in Admin Content](./images/admin-content-membership-open.png)

The picture shows Core description and the start of Core benefits. Gold and Platinum are further down the same form.

The homepage and Programs page read these fields. Saving refreshes those pages without a new code deploy. The save leaves prices, Stripe, and current members' access as they are.

These six fields are already filled. They still mention live classes. Recommended replacement, using only what is actually published:

**Core description.** Starter recurring membership with the recorded session library. In-person sessions are not included.

**Core benefits**

- Recorded session library
- Session replays
- Foundational breathwork recordings
- In-person sessions are not included

**Gold description.** Mid-tier membership with the recorded session library and session replays.

**Gold benefits**

- Recorded session library
- Session replays

**Platinum description.** Premium membership with everything in Gold.

**Platinum benefits**

- Everything in Elevate Gold

Leave out "full course library", "stronger accountability", and "priority support" unless you are happy describing them as general wording. The playable membership videos today are the four published recordings. Most other core-course lessons do not have a video yet. Take "Up to 2 live virtual classes" and "unlimited live virtual classes" off the cards if delivery is on demand. That edit leaves existing access in place.

## 5. Edit the homepage FAQ

1. Stay on Admin, then Content.
2. Scroll to the FAQ fields.
3. FAQ 3 and FAQ 4 currently say people choose a plan for live access and that Platinum includes the full live Elevate experience.
4. Replace those answers if that is no longer what you sell. Suggested FAQ 4 answer: Recorded sessions are available on demand. Retreats are offered separately.
5. Choose Save content.

![FAQ fields in Admin Content](./images/admin-content-faq-open.png)

## 6. Edit a product description

Checkout for the Reset uses the lesson list from the site code: Welcome video and 21 guided meditations. The stored product description is a separate field. The shop can still show it. On 13 December 2026 that stored sentence still mentioned a grocery list and a quiz.

1. Open Admin, then Products.
2. Find 7-Day Reset.
3. Choose Edit.
4. Replace Description with: Welcome video and 21 guided meditations: morning, afternoon, and evening for days 1-7.
5. Leave the slug, price, and Stripe price as they are. Choose Save product.

![Products list. Price and Stripe price identifier columns are hidden in this picture.](./images/admin-products.png)

![Edit dialog for 7-Day Reset. The description still shows the older grocery-list sentence. The Stripe price line is hidden.](./images/admin-product-edit-dialog.png)

The picture was taken without saving. Add a journal, grocery list, quiz, or a three-month limit only after those files and that rule exist.

## 7. Recorded sessions

1. Open Admin, then Recorded Sessions.
2. The four published sessions are Inner Child Healing, Manifestation Breathwork, Trauma Healing, and Visualization.
3. To add another, choose New session, upload the video, wait until it is ready, then publish.
4. A file in Google Drive does not appear in the library by itself.

![Recorded sessions list. Playback identifiers are hidden in this picture.](./images/admin-recorded-sessions.png)

Activate Money Mindset is in Drive and is not a row here. Publish it only if Deepa asks.

Members open the same four sessions from My Library, then Recorded Sessions. Visualization is the latest session, about 42 minutes. On 13 December 2026 playback was confirmed for all four: the playhead moved forward, and Visualization played as a real video.

![Member recorded-sessions library, with Visualization as the latest session](./images/library-recorded-list.png)

## 8. Reset course in the library

1. Open My Library, then The 7-Day Elevated Reset.
2. The course is the Welcome video plus 21 meditations: morning, afternoon, and evening for days 1-7.
3. On 13 December 2026 the playhead moved forward on all 22 lessons.

![Reset course lesson list in the member library](./images/reset-course.png)

## 9. Welcome lesson and "Preparing video..."

1. Open the Welcome lesson.
2. While the player requests a short-lived signed playback token, the screen says Preparing video...
3. That sentence is the normal wait for the token. The Welcome video is published and plays after the token returns (about 1:23).

![Welcome lesson showing Preparing video while the player initialises](./images/reset-lesson-1.png)

## 10. Schedule a live date

1. Open Admin, then Live Sessions.
2. Enter the title and start time.
3. Enter the Zoom participant URL and the Zoom host URL. Both stay on the server and are left out of the public page HTML.
4. Tick "Open this upcoming session for Live Breathwork public trial" only for the one public trial.
5. Choose Create draft session, then publish when the date is final.

![Live sessions form with an empty schedule](./images/admin-live-sessions.png)

Nothing is scheduled today, so the public trial page says no session is open.

![Public Live Breathwork page with no upcoming trial session](./images/live-breathwork-desktop.png)

## 11. Settings

1. Open Admin, then Settings.
2. The page lists environment variable names and whether each one is Configured.
3. It never shows the secret value. Change values in the hosting environment.

![Settings page listing configured environment names only](./images/admin-settings.png)

## 12. Public Reset page

The Reset page lists the Welcome video and the 21 meditations. Journal, grocery list, quiz, and a three-month limit are absent from the product, so they are absent from the page. That list is in the site code, not in Admin, then Content.

![Public Reset page on a desktop width](./images/desktop-reset.png)

![Public Reset page on a phone width](./images/mobile-reset.png)

## 13. Checkout consent and promo codes

1. From the Reset page, start checkout.
2. Read the educational disclaimer and choose I understand.
3. Continue to checkout goes to Stripe. Promo codes are entered on the Stripe payment page.
4. Create the code in Stripe. The website has no promo-code screen.

![Checkout consent step with the educational disclaimer in front of the form](./images/checkout-consent-stop.png)

The disclaimer covers part of the lesson sentence in this picture. Under the dialog, the consent step names the Welcome video and the 21 meditations. Verification stopped on this screen. No order was placed.

## Who changes what

### Completed in the product

- Sign-in, forgot password, and admin access for the existing Admin and Super Admin accounts.
- Cookie banner without a setup note. Essential only and Allow analytics dismiss it.
- Reset landing lists the Welcome video and the 21 meditations.
- Reset checkout names those same lessons.
- Public live-trial page has no catalog amount. With no session scheduled, it says no trial is open.
- Four published recordings and all 22 Reset lessons play. On 13 December 2026 the playhead moved forward on each one.
- "Preparing video..." is the signed playback-token wait.
- Visualization is a real video, about 42 minutes.
- Public /certificate is a 404.

### Client-managed content

Edited in the admin UI. A code deploy is not required after Save.

- Admin, then Content: the six membership fields and the FAQs.
- Admin, then Products: the stored description. Reset checkout ignores it. The shop can show it.
- Admin, then Recorded Sessions: publish or unpublish recordings.
- Admin, then Live Sessions: the trial date and Zoom links.

### External configuration

- Cloudflare Turnstile widget for elevate-healthsolutions.com, and the Turnstile keys in Vercel. The keys are absent, so the challenge is skipped.
- Google Tag Manager Consent Initialization inside container GTM-54JKK6HG. The container script still loads before a choice. Declining analytics leaves gtm.js in place. The container has to gate the tags.
- Stripe, in Deepa's Stripe account. Promo codes are created there.
- GitHub, Vercel, and Supabase stay on pm.socialcanvas@gmail.com. No account was transferred in this close.
- Meta ads access.
- GoDaddy DNS for site email.

### Still open

- Approved Terms and Refund copy, or an explicit approval to take those pages down. Pull request 14 is open and held. The placeholders stay on production.
- Reset journal, grocery list, and quiz files. They are not in the product.
- A three-month expiry rule. It is not built.
- Trial date, time, and Zoom link.
- Whether to publish Activate Money Mindset.

## How these pictures were checked

Playwright is not a dependency of this repository. The checks ran from a temporary directory, against production, in a headed Chrome window. The operator signed in by hand. The run was read-only: no Save, Publish, Delete, Upload, or Create, and no checkout was completed. The reusable scripts stay on the developer's machine at `~/elevate-handover-evidence/scripts/` (`public.mjs` and `run.mjs`). They are not in this repository. Temporary browser profiles were deleted after the run.
