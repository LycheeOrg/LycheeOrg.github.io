---
title: Statistics & Metrics
description: The statistics of an album, and how often albums and photos are viewed, downloaded and shared, in Lychee SE.
sidebar:
  order: 3
  badge:
    text: SE
    variant: tip
---

Besides [Insights](/docs/se/insights/), which describes your whole library, Lychee SE gives the statistics of each album, and counts how people use your gallery: views, downloads, shares, and a live feed of activity.

## Album statistics

In an album, the chart button of the album header (1) opens the album's statistics above its photos:

<a href="/docs/img/se/album-statistics.webp" title="Open the full-size screenshot"><img src="/docs/img/se/album-statistics.webp" alt="The statistics of an album: 20 photos, 20.31 MB, the space per size variant (original, medium, thumbs), and tables of the lenses, shutter speeds, apertures, ISO values and camera models used, with their counts. Marker 1 points at the chart button." width="1440" height="520" loading="lazy" /></a>

- the photos and space of the album, per size variant (original, medium, thumbnails…);
- the lenses, shutter speeds, apertures, ISO values and camera models used, with how many photos each.

## Engagement metrics

Turn on `metrics_enabled` (**Settings → Pro**) to count how often albums and photos are viewed, downloaded and shared:

- the counts appear in the album header, in the **Statistics** section of a photo's details (with its number of favourites), and on [Flow](/docs/features/flow/) cards;
- visitors who are not signed in are always counted; signed-in users only with `metrics_logged_in_users_enabed`; **admins are never counted**, so your own browsing does not inflate the numbers;
- who can see the counts is set by `metrics_access`: admins, owners of the album, signed-in users, or everyone.

### Live metrics

With `live_metrics_enabled` on, the bell button in the header of the gallery and of the Timeline (**Live Metrics**) opens a feed of what happens: album visits, favourites, downloads and shares, newest first. Visits of single photos are left out to keep it readable, and several events of the same kind on the same item within a minute show as one.

Users who are not admins only see the activity on their own albums and photos. Entries older than `live_metrics_max_time` days are not shown, and only the latest `live_metrics_result_limit` are listed.

## Settings

In **Settings → Pro**:

| Setting | Description | Default |
|---|---|---|
| `metrics_enabled` | Count views, downloads and shares of albums and photos. | off |
| `metrics_logged_in_users_enabed` | Also count signed-in users (admins are never counted). | off |
| `metrics_access` | Who sees the counts: `admin`, `owner`, `logged-in users` or `public`. | `admin` |
| `live_metrics_enabled` | Turn on the live feed. | off |
| `live_metrics_access` | Who can open the live feed: `admin` or `logged-in users`. | `admin` |
| `live_metrics_max_time` | How many days of activity the feed shows. | `30` |
| `live_metrics_result_limit` | The most entries the feed lists. | `1000` |
| `live_metrics_cleanup` | When older entries are deleted: `deferred` (after the feed is sent), `sync` (before it is read), or `disabled` (never; they stay hidden). | `deferred` |
