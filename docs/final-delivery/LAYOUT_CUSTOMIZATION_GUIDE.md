# Layout customization

13 December 2026.

## What you can change without a developer

Admin, then Content. That screen edits public sentences, line lists, links, and the images listed there. It includes the six membership fields and the homepage FAQ. Save content. The public pages that use those fields refresh without a code deploy.

It does not edit prices, Stripe, who can watch a video, or the order of page sections.

## What stays in code

Colours, type, spacing, and section order are in the site styles. Changing them is a code change and a deploy. There is no page builder.

The Reset included-lesson list, the trial page's empty state, and the nonprofit benefit list are also in code. They were updated in this close so they do not advertise missing files or weekly live classes.

## What not to do

Do not use GitHub access to restyle the live site. A bad push deploys to production. Ask for a specific screen change instead.
