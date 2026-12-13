# Known limitations

13 December 2026. This close does not include ongoing maintenance.

- Approved Terms and Refund text does not exist. Production still shows the placeholder pages. They stay until the client supplies approved copy or explicitly approves removing them. Pull request 14 holds that removal and is not merged. Privacy and the educational disclaimer remain.
- Core, Gold, and Platinum cards, and homepage FAQ 3 and FAQ 4, still mention live access until the client edits them. The editor can do that without a deploy. Code defaults were left in place so a content reset matches today's database.
- Member screens still describe live sessions and quotas. Session scheduling was left as it is. No live class is scheduled.
- The public trial page still explains a one-time live session for when a date exists. With no date, it only says none is open.
- Reset journal, grocery list, quiz, and a three-month cutoff are not in the product. The checkout step no longer claims them. The stored product description can still be edited under Admin, then Products.
- A trial date, time, and Zoom link have not been provided. Until they are, the public trial page says no session is open.
- Meta ads access has not been granted. GoDaddy DNS for site email was not changed. Both stay with the client.
- Activate Money Mindset audio is in Drive and is not published.
- Most core-course lesson rows have no playable video.
- Turnstile is off until `TURNSTILE_SITE_KEY` (or `NEXT_PUBLIC_TURNSTILE_SITE_KEY`) and `TURNSTILE_SECRET_KEY` are set and the site is redeployed.
- Google Tag Manager (`GTM-54JKK6HG`) loads on every page before a consent choice. Declining analytics stores that choice and pushes `cookie_consent` with analytics denied. It does not block the container. A Consent Initialization tag inside GTM is still required if tags must wait for consent. GTM was not changed.
- The stored product description for 7-Day Reset can still contain the older grocery-list sentence. Checkout does not display that field. An admin edits it under Admin, then Products.
- There are 0 paid orders. Stripe events stored in the database are test mode.
- Google Drive is not connected to the library.
- No page builder or colour editor. See the layout guide.
- GitHub, Vercel, and Supabase were not transferred. Stripe was not transferred.
- The 45th retreat lead was not classified and was not deleted.
