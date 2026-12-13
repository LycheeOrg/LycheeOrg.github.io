---
title: Albums
description: Create, organize, and manage photo albums in Lychee.
sidebar:
  order: 1
---

Albums are the primary way to organize photos in Lychee. You can create unlimited albums, nest them within each other, and customize their appearance.

## Creating Albums

To create an album, click the **+** button in the top bar and select **New Album**. You can also create albums within albums for hierarchical organization. The same menu creates [Tag Albums](/docs/features/tagging/#tag-albums) and, in v8, Person Albums. Dropping a folder from your computer onto the gallery creates an album for it, with sub-albums for its sub-folders (`folder_upload_enabled`).

## Album Features

- **Unlimited albums** — no restrictions on the number of albums
- **Albums within albums** — organize your library with nested album structures
- **Customizable covers** — choose which photo represents the album
- **Customizable header photo** — set a banner image at the top of the album, or use a compact header without image. In v8, an album with geotagged photos can also use a [map header](/docs/features/map/)
- **Customizable layouts** — choose between justified, masonry, square or grid photo layouts, and show sub-albums as a grid or a list
- **Customizable sorting** — sort photos by date, title, or other criteria
- **Customizable aspect ratio** — control thumbnail proportions in album views
- **Timeline view** — browse photos chronologically within an album; in v8, a date scrubber lets you jump to a date (see [Timeline](/docs/features/timeline/))
- **Filters** — narrow the photos shown by tags or star rating, by highlight <span class="se-tag">SE</span>, and in v8 with culling enabled, by pick/reject and colour label
- **Album tags** (v8) — attach tags to the album itself (see [Tagging](/docs/features/tagging/))
- **Friendly URLs** — give an album a slug to open it at `/gallery/your-slug` <span class="se-tag">SE</span>
- **Embed support** — embed albums in other websites

## Album Sharing

Albums can be shared with specific users or made public. See [Sharing](/docs/usage/sharing/) for details on access control.

## Downloading Albums

Albums can be downloaded as ZIP archives containing all photos at their original resolution, or at a smaller size (medium, small or thumbnail). With `download_archive_chunked`, large downloads are split into several numbered ZIP parts of `download_archive_chunk_size` photos (default `300`).

## Per-Album Customizations

Each album supports individual customization of:

- Photo sorting order
- Album cover selection
- Header photo
- Thumbnail aspect ratio
- Photo layout style (justified, masonry, square, grid)
- Timeline display: default or off for everyone, a specific granularity with the Supporter Edition
