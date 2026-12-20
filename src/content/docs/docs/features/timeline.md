---
title: Timeline
description: Browse photos chronologically with the timeline view.
sidebar:
  order: 5
---

The Timeline provides a chronological view of your photos, making it easy to browse your library by date.

## Features

- **Standalone page** — access the timeline as a dedicated page (`timeline_page_enabled`; open to anonymous visitors only with `timeline_photos_public`)
- **Direct date access** — jump to a specific date. A date scrubber on the right edge shows the dates covered, with a magnifying lens while you hover or drag it
- **Order by date taken or upload date** — `timeline_photos_order` (`taken_at` by default, or `created_at`)
- **Timeline inside albums** — photos and sub-albums of an album can be grouped under date headers (`timeline_photos_enabled`, `timeline_albums_enabled`)
- **Album date scrubber** — albums sorted by date and holding only photos or only sub-albums get the same scrubber (`album_date_scrubber_enabled`, on by default, overridable per album); press `d` to show or hide it
- **Access control** — respects album-level permissions

<img src="/docs/img/features/timeline-lens.webp" alt="The date scrubber of the timeline: the magnifying lens enlarges the dates around the pointer, and a label shows the date under it (18 Jul 2024, 1 photo)." width="400" height="480" loading="lazy" />

## Supporter Edition Features

With the [Supporter Edition](/docs/se/overview/):

- **Custom granularity** — choose the time grouping: year, month or day for albums (`timeline_albums_granularity`), and year, month, day or hour for photos (`timeline_photos_granularity`)
- **Custom format** — customize the date display format
- **Customizable timeline per album** — choose a specific granularity for each album (without the Supporter Edition, an album can only use the default granularity or turn the timeline off)
- **Scrubber lens** — tune the size and zoom of the scrubber's magnifying lens (`timeline_lens_*`)
