---
title: Culling
description: Pick, reject and colour-label photos in Lychee Pro, on your own or with your clients.
sidebar:
  order: 4
  badge:
    text: Pro
    variant: caution
---

Culling is the first sort after a shoot: keep the good frames, set aside the rest. Lychee Pro gives each photo of an album a **pick** or **reject** flag and a **colour label**, and lets you share that work with a client: they pick the photos they want, you see their choice.

<a href="/docs/img/se/culling-grid.webp" title="Open the full-size screenshot"><img src="/docs/img/se/culling-grid.webp" alt="An album with culled photos: picked photos carry a green check in their corner, and colour labels draw a coloured glow around the thumbnails (blue, green, red)." width="1440" height="810" loading="lazy" /></a>

## Turn it on

In **Settings → Pro**, turn on **Enable culling and colour labels**. Two more settings decide who sees the result:

| Setting | Default | |
|---|---|---|
| **Who sees pick, reject and colour labels** | editor | `editor`: the people who may edit the album. `authenticated`: every signed-in user who can open the album. `anonymous`: everyone who can open it. Admins always see them. |
| **Who rejected photos are hidden from** | shown | `shown`: rejected photos stay visible. `hidden_from_visitors`: visitors who are not signed in no longer see them. `hidden_from_everyone`: hidden from everyone who cannot see the culling. Admins always see them. |

Turning culling off hides the flags and labels from everyone, but keeps them: turn it back on and they are there again.

## Pick, reject and label

There is one flag and one label per photo and per album: the same photo can be picked in one album and rejected in another.

- In the photo view, the **Pick** and **Reject** buttons of the dock; click again to clear.
- On a photo, or on a selection, the right-click menu: **Pick / Reject** (**Pick**, **Reject**, **Clear pick/reject**) and **Colour label** (Red, Yellow, Green, Blue, Purple, **Clear colour label**).
- With the keyboard, on the open photo or on the selected photos:

| Key | Action |
|---|---|
| `p` | Pick |
| `x` | Reject |
| `u` | Clear the pick or reject (in the photo view; in an album, `u` uploads) |
| `6` `7` `8` `9` | Colour label red, yellow, green, blue; press again to clear |
| Caps Lock | When on, move to the next photo after a rating, pick, reject or colour key |

With Caps Lock on, you can go through a whole shoot with one hand: rate or flag, and the next photo comes.

<a href="/docs/img/se/culling-photo.webp" title="Open the full-size screenshot"><img src="/docs/img/se/culling-photo.webp" alt="A picked photo in the photo view: a green check in the top-left corner, a green frame for its colour label, and the five colours under the photo." width="1440" height="810" loading="lazy" /></a>

In the album, picked and rejected photos carry a badge in their corner, and labelled photos a coloured glow. The photo view draws the label as a frame.

## Filter

As soon as an album has flags or labels, its photo toolbar gets two filters:

<a href="/docs/img/se/culling-filters.webp" title="Open the full-size screenshot"><img src="/docs/img/se/culling-filters.webp" alt="The photo toolbar of an album with the culling filters: marker 1 on the five colour dots and No colour label, marker 2 on the Picked, Rejected and Unflagged buttons; Picked is selected and only picked photos are shown." width="1440" height="420" loading="lazy" /></a>

1. **Filter by colour label**: one or several colours, or **No colour label**;
2. **Filter by pick or reject**: **Picked**, **Rejected** or **Unflagged**.

When rejected photos are hidden, a **Show rejected photos** button brings them back for you.

## Let a client cull

A client can pick and label the photos of their gallery themselves:

- for a client who has an account, share the album with them and tick **Grants pick, reject and colour labels** (see [Share with users](/docs/usage/sharing/#share-with-users));
- for a client without an account, open the album's **Visibility** and turn on **Visitors may pick, reject and label**, together with **Public** and, usually, **Password protected**.

<a href="/docs/img/se/culling-client.webp" title="Open the full-size screenshot"><img src="/docs/img/se/culling-client.webp" alt="A client, not signed in, has picked a photo of their password-protected gallery: the photo shows the green check of a pick." width="1440" height="810" loading="lazy" /></a>

Picks and labels are shared: what the client sets is what you see, and the last change wins. With the default **Who sees pick, reject and colour labels** (`editor`), the client sees a flag as they set it, but not the album's flags when they come back; set it to `authenticated` or `anonymous` if clients should see them.

Culling needs Pro to set flags and labels; once set, they stay visible as configured.

## Lightroom ratings and labels

When a photo carries Lightroom metadata, Lychee imports its colour label at upload, and a Lightroom **reject** rejects the photo in its album (see the [`xmp_import_colour_label`](/docs/getting-started/settings/#xmp_import_colour_label) and [`xmp_import_rating`](/docs/getting-started/settings/#xmp_import_rating) settings).

For photos uploaded before, the **XMP data** task of the [Maintenance page](/docs/administration/dashboard/) reads the files again and applies their colour labels when [`xmp_import_colour_label`](/docs/getting-started/settings/#xmp_import_colour_label) is on. It applies their ratings and rejects only when [`xmp_backfill_rating`](/docs/getting-started/settings/#xmp_backfill_rating) is on.
