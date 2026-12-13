# Scope and change history

This close finishes the agreed site, not a new product phase.

## Already in production before 13 December 2026

- Admin can create live sessions and publish recordings. Deepa is already Admin.
- Four breathwork recordings and the 22 Reset lessons (Welcome plus 21 meditations) are published.
- Signup is name, email, and password. Certificates are hidden.
- Guest checkout and product promotion codes are on. Codes are created in Stripe, not in the website.
- Cookie consent, a privacy page, and an educational disclaimer exist.
- Bot rate limits have been recording since 16 November 2026. 44 older retreat leads are flagged. One later lead is unreviewed and was not deleted.

## Deployed 13 December 2026, 18:41 IST (13:11 UTC)

Production commit `23ad75b89457fa5695b8040ba82f7e596773a64a` (pull request 13, squash merge). Vercel production deployment `dpl_BaAssoT4PPHT7hfEpA6Am1Rip3ra` is Ready on elevate-healthsolutions.com.

## What that deploy contains

- Terms and Refund pages are unchanged in this release. Production still shows the placeholders. A separate pull request removes them only after the client supplies approved copy or approves the removal. Privacy stays either way.
- The cookie banner no longer tells visitors about tag-manager setup.
- The live trial page no longer shows an internal price note. Checkout still refuses an unapproved price.
- The Reset page names the Welcome video and the 21 meditations.
- A few public sentences the editor cannot change no longer promise weekly live classes. Plan cards and FAQs were left for the client to edit. Those edits are inside the same squash commit, not a separate hash on `main`.

## Checkout description, 13 December 2026, 18:53 IST (13:23 UTC)

Production commit `2ad0a87a52bba77a8ee3e2b8d8ddd7f57314d7b4` (pull request 16). The Reset consent step now names the Welcome video and the 21 meditations. The product description row in the database was not edited. An admin can still change that row under Admin, then Products.

## Docs-only releases the same day

- Pull request 15, commit `952f2d8`, 18:46 IST (13:16 UTC).
- Pull request 17, commit `4b1d350`, 18:55 IST (13:25 UTC).

## Not in this close

Page builder, colour editor, account transfers, a 3-month access cutoff, missing Reset PDFs, a Start Here video on the public page, live Stripe price changes, and deleting leads.
