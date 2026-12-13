# Admin guide

Sign in at https://elevate-healthsolutions.com/login with your own email and password. There is no shared password. If you forget it, use Forgot password.

Deepa Pattani (allenpharmacist@gmail.com) is already Admin. Both Ritika emails are Super Admin.

## Edit membership wording

Admin and Super Admin can both do this. Members cannot.

1. Open Admin, then Content.
2. Find Core description, Core benefits, Gold description, Gold benefits, Platinum description, and Platinum benefits.
3. Benefits are one item per line.
4. Choose Save content.

The homepage and Programs page read these fields. Saving refreshes those pages without a new code deploy. The save does not change prices, Stripe, or what a current member can open.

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

Do not paste "full course library", "stronger accountability", or "priority support" unless you are happy describing them as general wording. The playable membership videos today are the four published recordings. Most other core-course lessons do not have a video yet. "Up to 2 live virtual classes" and "unlimited live virtual classes" should come off the cards if delivery is on demand. That edit does not remove anyone's existing access.

## Edit the homepage FAQ

In the same Content screen, FAQ 3 and FAQ 4 currently say people choose a plan for "live access" and that Platinum includes "the full live Elevate experience". Replace those answers in the same form if that is no longer true. Suggested FAQ 4 answer: Recorded sessions are available on demand. Retreats are offered separately.

## Add a recording

Admin, then Recorded Sessions. Create the session, upload the video, and publish it. A file in Google Drive does not appear in the library by itself.

The four recordings already published are Inner Child Healing, Manifestation Breathwork, Trauma Healing, and Visualization. Activate Money Mindset is in Drive and is not published.

## Schedule a live date

Admin, then Live Sessions. Add the title, start time, and Zoom link, then publish. Nothing is scheduled today, so the public trial page correctly says no session is open.

## Reset page and checkout

The Reset page lists the Welcome video and the 21 meditations that are already in the course. Journal, grocery list, quiz, and a three-month limit are not in the product, so they are not on the page. That list is in the site code, not in Admin, then Content.

Checkout for the Reset uses that same lesson list. It does not use the product description stored in the database.

The stored description is still editable, and it still has the older sentence about a grocery list and a quiz until someone changes it. That field also appears if the product is shown in the shop.

1. Open Admin, then Products.
2. Edit 7-Day Reset.
3. Replace Description with: Welcome video and 21 guided meditations: morning, afternoon, and evening for days 1-7.
4. Save.

Do not add a journal, grocery list, quiz, or a three-month limit unless those files and that rule actually exist.

## Promo codes

Create the code in Stripe. The customer sees it on the payment page after they choose the Reset. The website does not have a promo-code screen.
