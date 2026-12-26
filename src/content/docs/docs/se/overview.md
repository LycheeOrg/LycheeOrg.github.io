---
title: Supporter Edition Overview
description: What the Lychee Supporter Edition and Pro add, how to get a licence key, and where each feature is documented.
sidebar:
  order: 1
---

The **Lychee Supporter Edition (SE)** includes everything in the Free Edition, plus extra features as a thank-you for supporting the development of Lychee. **Pro** is a higher tier on top of SE, for professional photographers and businesses: it adds a webshop and tools to work with clients.

Throughout the documentation, <span class="se-tag">SE</span> marks a feature of the Supporter Edition and <span class="pro-tag">Pro</span> one of Pro. Everything else is free.

## How to get the Supporter Edition

1. Support Lychee via [GitHub Sponsors](https://github.com/sponsors/LycheeOrg). Pro comes with a higher sponsorship tier. If you support Lychee through Open Collective, contact us by email or on Discord for your key.
2. Sign in with your GitHub account on [keygen.lycheeorg.dev](https://keygen.lycheeorg.dev) and copy your personal licence key.
3. In Lychee, open **Settings** and enter the key in the **Lychee SE** section. The **About Lychee** dialog, from the left menu, also has a registration link.

One key works on as many of your Lychee installations as you like.

Licence keys are rotated regularly. To renew yours automatically, create an API token on [keygen.lycheeorg.dev](https://keygen.lycheeorg.dev) and set it as `KEYGEN_API_KEY` in your `.env` file (see [Configuration](/docs/getting-started/configuration/)): Lychee then fetches the new key when an administrator signs in.

## Try before you subscribe

Turn on **Preview Lychee SE features** in the **Lychee SE** section of the Settings. Lychee then shows the SE settings and controls, marked with an SE badge, without unlocking them; Insights shows sample data. Pro features have no preview.

## When a key expires

Lychee falls back to the Free Edition, and the Settings page says so. Your photos and settings are kept; the exclusive features are disabled until you enter the new key.

## What you get

### Insights

| Feature | Edition | |
|---|---|---|
| [Insights](/docs/se/insights/) | <span class="se-tag">SE</span> | Charts about your library: storage, places, people, cameras and lenses, shooting rhythm… |
| [Public insights](/docs/se/insights/#public-insights) | <span class="se-tag">SE</span> | Charts for your visitors, over the photos of your public albums only and without the storage figures |
| [Album statistics](/docs/se/statistics/#album-statistics) | <span class="se-tag">SE</span> | Storage, cameras, lenses and exposure settings of one album |
| [View, download and share counts](/docs/se/statistics/#engagement-metrics) | <span class="se-tag">SE</span> | Per album and photo, plus a live feed of activity |

### Showcase your work

| Feature | Edition | |
|---|---|---|
| [Landing page layouts](/docs/se/landing-page/) | <span class="se-tag">SE</span> | Portfolio, Meridian and Studio layouts, animations, featured photos and albums |
| [Enhanced album header](/docs/se/display/#enhanced-album-header) | <span class="pro-tag">Pro</span> | Full-width header with a large title, its colour, position and focus point |
| [Lightroom edits](/docs/se/display/#lightroom-edits) | <span class="se-tag">SE</span> | Show the Lightroom develop settings of a photo, and export them as a preset |
| [Display options](/docs/se/display/) | <span class="se-tag">SE</span> | Tags on thumbnails, albums per row on phones, timeline and Flow settings, custom album URLs |
| [White label](/docs/se/white-label/) | <span class="se-tag">SE</span> | Remove the Lychee branding |

### Work with clients

| Feature | Edition | |
|---|---|---|
| [Webshop](/docs/webshop/overview/) | <span class="pro-tag">Pro</span> | Sell digital files, prints and custom sizes, with Mollie, PayPal or offline payments |
| [Culling](/docs/se/culling/) | <span class="pro-tag">Pro</span> | Pick, reject and colour-label photos, with your clients too |
| [Comments](/docs/se/comments/) | <span class="pro-tag">Pro</span> | Comments on albums and photos, from users and, if you allow it, visitors |
| [Watermarking](/docs/se/watermarking/) | <span class="se-tag">SE</span> | Stamp your mark on the photos visitors see |
| [Highlights](/docs/se/display/#highlighted-photos) | <span class="se-tag">SE</span> <span class="pro-tag">Pro</span> | Filter and copy the highlighted photos (SE); choose who sees highlights (Pro) |
| [Ratings](/docs/se/display/#ratings) | <span class="se-tag">SE</span> | Public ratings, display options, Best Pictures smart albums |
| [Personal favourites](/docs/se/display/#personal-favourites) | <span class="se-tag">SE</span> | Visitors keep their own favourites in their browser |
| [Downloads and privacy](/docs/se/display/#downloads-and-privacy) | <span class="se-tag">SE</span> | Restrict the sizes offered for download; hide photo details or titles |
| [Contact form](/docs/se/contact-form/) | <span class="se-tag">SE</span> <span class="pro-tag">Pro</span> | A contact page and an inbox (SE); your own texts (Pro) |

### Library and uploads

| Feature | Edition | |
|---|---|---|
| [Renaming rules](/docs/se/renamer/) | <span class="se-tag">SE</span> | Clean up photo and album titles at upload, or on demand |
| [Guest uploads](/docs/se/uploads/#guest-uploads) | <span class="se-tag">SE</span> | Let visitors upload into an album, with approval |
| [Photo versions](/docs/se/photo-versions/) | <span class="se-tag">SE</span> | Replace a photo with a new edit and keep the previous ones |
| [ZIP extraction](/docs/se/uploads/#zip-archives) | <span class="se-tag">SE</span> | Upload a ZIP: its folders become albums |
| [Auto-resize originals](/docs/se/uploads/#auto-resize-originals) | <span class="se-tag">SE</span> | Shrink oversized originals at upload |
| [Colour palettes](/docs/se/uploads/#colour-palettes) | <span class="se-tag">SE</span> | The five main colours of each photo, searchable |
| [Duplicate finder](/docs/se/uploads/#duplicate-finder) | <span class="se-tag">SE</span> | Find duplicates by title, or within an album |
| [Sensitive content detection](/docs/se/nsfw-classification/) | <span class="se-tag">SE</span> | Detect NSFW uploads and hold them for review |
| [Encrypted image links](/docs/se/aes-links/) | <span class="se-tag">SE</span> | Encrypt every image link (protected photos are encrypted in every edition) |

### Users and sign-in

| Feature | Edition | |
|---|---|---|
| [User groups](/docs/se/user-groups/) | <span class="se-tag">SE</span> | Share albums with a whole group; let group admins manage members |
| [Several administrators](/docs/se/users/#several-administrators) | <span class="se-tag">SE</span> | Give other users admin rights |
| [Upload quotas](/docs/se/users/#upload-quotas) | <span class="se-tag">SE</span> | Limit the space each user may fill |
| [Admin notes](/docs/se/users/#admin-notes) | <span class="se-tag">SE</span> | Private notes on user accounts |
| [LDAP sign-in](/docs/getting-started/configuration/#ldap) | <span class="se-tag">SE</span> | Sign in with LDAP or Active Directory accounts |
| [Sign-in link by email](/docs/se/users/#sign-in-link-by-email) | <span class="pro-tag">Pro</span> | Sign in with a link sent by email |

The [feature comparison](/get-supporter-edition/) lists every difference between the editions.

## Licensing

The Supporter Edition uses the same **MIT licence** as the Free Edition. Lychee remains fully open source: the SE code is on GitHub too.

## Managing your subscription

Manage your GitHub Sponsors subscription on [GitHub](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-sponsors/downgrading-a-sponsorship).

## Lost your licence key?

Retrieve it again at [keygen.lycheeorg.dev](https://keygen.lycheeorg.dev).
