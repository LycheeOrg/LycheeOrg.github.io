---
title: Supporter Edition Overview
description: Overview of the Lychee Supporter Edition and its exclusive features.
sidebar:
  order: 1
---

The **Lychee Supporter Edition (SE)** includes all features of the Free Edition, plus exclusive additions as a thank-you for supporting the development of Lychee.

## How to Get the Supporter Edition

1. Support Lychee via [GitHub Sponsors](https://github.com/sponsors/LycheeOrg).
2. Log in with your GitHub account on [keygen.lycheeorg.dev](https://keygen.lycheeorg.dev) and retrieve your personal license key.
3. In Lychee, open **Settings** and enter your license key in the **Lychee SE** section. You can also open the **About Lychee** dialog from the **Left menu** and follow the registration link.

License keys are rotated regularly. To renew yours automatically, create an API token on [keygen.lycheeorg.dev](https://keygen.lycheeorg.dev) and set it as `KEYGEN_API_KEY` in your `.env` file (see [Configuration](/docs/getting-started/configuration/)): Lychee then fetches the new key when an administrator logs in.

## Exclusive Features

| Feature | Description |
|---------|-------------|
| [Statistics](/docs/se/statistics/) | Detailed statistics on your library, albums, and usage, plus view, download, and share counts per album and photo |
| [Insights](/docs/se/statistics/#usage-statistics) | Library insights (v8) and activity punch card (v7) |
| [Live metrics](/docs/se/statistics/#live-metrics) | Real-time feed of visits, favourites, downloads, and shares |
| Colour palette extraction | Extract the 5 most used colours of each photo |
| Auto-resize originals | Downscale originals on upload when they exceed a maximum size (v8) |
| [User Groups](/docs/se/user-groups/) | Organize users into groups with shared permissions |
| [Upload quotas](/docs/usage/users/) | Set per-user upload limits |
| [Admin notes](/docs/usage/users/) | Add internal notes to user accounts |
| [Multi-admin support](/docs/usage/users/) | Delegate admin responsibilities |
| [LDAP login](/docs/getting-started/configuration/#ldap) | Sign in with LDAP / Active Directory accounts |
| Anonymous uploads | Let guests upload to public albums, with a configurable guest upload trust level |
| [Watermarking](/docs/se/watermarking/) | Apply custom watermarks to your photos, watermark existing photos and albums on demand, and optionally enforce it without opt-out |
| Renaming rules | Custom file renaming on import/upload |
| Extract zip archives | Extract ZIP archives on upload and import their content |
| Personal favourites | Let visitors mark photos as favourites, saved in their browser |
| Contact form | Built-in contact form module |
| [Sensitive content detection](/docs/se/nsfw-classification/) | Automatically detect and moderate NSFW uploads (v8) |
| [Birthdates & ages](/docs/features/facial-recognition/) | Show the birthdate and age of people (v8) |
| [Custom timeline](/docs/features/timeline/) | Configure timeline granularity per album, and custom timeline date formats |
| Custom date scrubber labels | Choose the date format of the date scrubber labels (v8) |
| Timeline magnifying lens | Configure the magnifying lens of the timeline date rail (v8) |
| [Flow customizations](/docs/features/flow/) | Opt-in or automatic strategy, compact mode, and extensive flow card customizations |
| [Tags on thumbnails](/docs/features/tagging/) | Show tags on photo thumbnails in the album view |
| Custom album URLs | Give albums a custom URL slug |
| [Best Pictures & My Best Pictures](/docs/features/smart-albums/) | Smart albums of the best-rated photos |
| Public ratings | Public photo ratings and rating display options |
| Highlighted photos tools | Filter highlighted photos and copy their names |
| Hide EXIF & file names | Hide EXIF details and file names from visitors |
| Restrict downloadable sizes | Choose which photo sizes can be downloaded |
| Albums per row on mobile | Configure the number of albums per row on mobile |
| Duplicate search by title & within albums | Extra criteria for the duplicate finder |
| Landing page extras | Extra layouts and animations, and featured content on the landing page (v8) |
| [White Label](/docs/se/white-label/) | Remove all Lychee branding for a custom look |
| [AES-Secured Links](/docs/se/aes-links/) | Encrypted, tamper-proof photo links (SE on v7 only; available to everyone on v8) |
| [Webshop](/docs/webshop/overview/) | Sell your photos with integrated payment support (Pro) |
| Culling | Pick, reject, and colour-label photos (Pro, v8) |
| Magic link sign-in | Sign in with a link sent by email (Pro, v8) |
| Enhanced album header | Customise the album header: title style, position, and focus point (Pro) |
| Highlight visibility | Control who sees highlighted photos (Pro) |

## Licensing

The Supporter Edition uses the same **MIT license** as the Free Edition. Lychee remains fully open source — the SE code is available on GitHub.

## Managing Your Subscription

You can manage your GitHub Sponsors subscription directly on [GitHub](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-sponsors/downgrading-a-sponsorship).

## Lost Your License Key?

Retrieve your personal license key again at [keygen.lycheeorg.dev](https://keygen.lycheeorg.dev).
