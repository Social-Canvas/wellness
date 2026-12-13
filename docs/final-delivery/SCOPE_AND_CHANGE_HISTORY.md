# Scope and change history

This close finishes the agreed site, not a new product phase.

## Already in production before 13 December 2026

- Admin can create live sessions and publish recordings. Deepa is already Admin.
- Four breathwork recordings and the 22 Reset lessons (Welcome plus 21 meditations) are published.
- Signup is name, email, and password. Certificates are hidden.
- Guest checkout and product promotion codes are on. Codes are created in Stripe, not in the website.
- Cookie consent, a privacy page, and an educational disclaimer exist.
- Bot rate limits have been recording since 16 November 2026. 44 older retreat leads are flagged. One later lead is unreviewed and was not deleted.

## Local commits on 13 December 2026, not deployed

- Terms and Refund pages are unchanged in this release. Production still shows the placeholders. A separate pull request removes them only after the client supplies approved copy or approves the removal. Privacy stays either way.
- The cookie banner no longer tells visitors about tag-manager setup.
- The live trial page no longer shows an internal price note. Checkout still refuses an unapproved price.
- The Reset page names the Welcome video and the 21 meditations.
- Commit `c63cf4f` changes a few public sentences the editor cannot change so they no longer promise weekly live classes. Plan cards and FAQs were left for the client to edit.

## Not in this close

Page builder, colour editor, account transfers, a 3-month access cutoff, missing Reset PDFs, a Start Here video on the public page, live Stripe price changes, and deleting leads.
