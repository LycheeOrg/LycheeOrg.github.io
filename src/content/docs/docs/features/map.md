---
title: Map
description: View geotagged photos on an interactive map.
sidebar:
  order: 4
---

The Map module displays your geotagged photos on an interactive map, showing where your photos were taken.

<a href="/docs/img/features/map.webp" title="Open the full-size screenshot"><img src="/docs/img/features/map.webp" alt="The map of an album: its photos placed across Europe." width="1440" height="810" loading="lazy" /></a>

## Features

- Interactive map with photo markers
- Cluster markers for areas with many photos
- Click markers to preview photos
- Map of the whole gallery, or of a single album (optionally including its sub-albums, `map_include_subalbums`)
- GPX tracks attached to an album are drawn on the album's map. An album can have several tracks, added in the **Tracks** section of the album settings and shown with a legend
- **Map header** — an album can use a map of its geotagged photos and tracks as its header (**Use map header** in the album settings)

<a href="/docs/img/features/map-header.webp" title="Open the full-size screenshot"><img src="/docs/img/features/map-header.webp" alt="An album whose header is a map of its photos." width="1440" height="420" loading="lazy" /></a>

## Requirements

A photo needs a position to be placed on the map. Lychee reads it from the GPS data in the EXIF metadata, which most modern smartphones and GPS-enabled cameras embed automatically. A photo without a position, or with a wrong one, can be placed by hand with **Set Location** when you [edit the photo](/docs/usage/photos/#edit-a-photo).

## Configuration

The map module can be enabled or disabled in the [Settings](/docs/getting-started/settings/) (`map_display`, off by default, and `map_display_public` for anonymous visitors). You can also configure the map provider (`map_provider`). With `location_decoding`, Lychee turns GPS coordinates into a place name shown with the photo (`location_show`, and `location_show_public` for anonymous visitors). Sensitive photos are left out of the map while `hide_nsfw_in_map` is on (default).
