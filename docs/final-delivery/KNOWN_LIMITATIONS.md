# Known limitations

13 December 2026. This close does not include ongoing maintenance.

- Approved Terms and Refund text does not exist. Production still shows the placeholder pages. They stay until the client supplies approved copy or explicitly approves removing them. That removal is a separate pull request, not this release. Privacy and the educational disclaimer remain.
- Core, Gold, and Platinum cards, and homepage FAQ 3 and FAQ 4, still mention live access until the client edits them. The editor can do that without a deploy. Code defaults were left in place so a content reset matches today's database.
- Member screens still describe live sessions and quotas. Session scheduling was left as it is. No live class is scheduled.
- The public trial page still explains a one-time live session for when a date exists. With no date, it only says none is open.
- Reset journal, grocery list, quiz, and a three-month cutoff are not in the product.
- Activate Money Mindset audio is in Drive and is not published.
- Most core-course lesson rows have no playable video.
- Turnstile is off until `TURNSTILE_SITE_KEY` (or `NEXT_PUBLIC_TURNSTILE_SITE_KEY`) and `TURNSTILE_SECRET_KEY` are set and the site is redeployed.
- Google Tag Manager (`GTM-54JKK6HG`) loads on every page before a consent choice. Declining analytics stores that choice and pushes `cookie_consent` with analytics denied. It does not block the container. A Consent Initialization tag inside GTM is still required if tags must wait for consent. GTM was not changed.
- The Reset checkout step still shows older product text that mentions a grocery list and a quiz. The landing page does not. That product text was not changed in this deploy.
- There are 0 paid orders. Stripe events stored in the database are test mode.
- Google Drive is not connected to the library.
- No page builder or colour editor. See the layout guide.
- GitHub, Vercel, and Supabase were not transferred. Stripe was not transferred.
- The 45th retreat lead was not classified and was not deleted.
