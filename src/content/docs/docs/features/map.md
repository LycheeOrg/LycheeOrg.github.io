---
title: Map
description: View geotagged photos on an interactive map.
sidebar:
  order: 4
---

The Map module displays your geotagged photos on an interactive map, showing where your photos were taken.

## Features

- Interactive map with photo markers
- Cluster markers for areas with many photos
- Click markers to preview photos
- Map of the whole gallery, or of a single album (optionally including its sub-albums, `map_include_subalbums`)
- GPX tracks attached to an album are drawn on the album's map. v8 supports several tracks per album, managed in the **Tracks** tab of the album settings and shown with a legend; v7 has one track per album (**Upload track** in the album's **+** menu)
- **Map header** (v8) — an album can use a map of its geotagged photos and tracks as its header (**Use map header** in the album settings)

## Requirements

Photos must contain GPS data in their EXIF metadata for map placement. Most modern smartphones and GPS-enabled cameras embed this data automatically.

## Configuration

The map module can be enabled or disabled in the [Settings](/docs/getting-started/settings/) (`map_display`, off by default, and `map_display_public` for anonymous visitors). You can also configure the map provider (`map_provider`). With `location_decoding`, Lychee turns GPS coordinates into a place name shown with the photo (`location_show`, and `location_show_public` for anonymous visitors). Sensitive photos are left out of the map while `hide_nsfw_in_map` is on (default).
