---
title: Layouts & Gallery Sizes
description: The five ways Lychee lays out photos, album tiles and their aspect ratio, and the Gallery sizes page that tunes them with a live preview.
sidebar:
  order: 0
---

Lychee can lay out the photos of an album in five ways, and you decide how large tiles and photos are, for the whole gallery or album by album.

## Photo layouts

The five buttons at the right of an album's photo toolbar switch the layout for you, on this visit. On a phone, the layout set for the album is used.

### Justified

<a href="/docs/img/features/layout-justified.webp" title="Open the full-size screenshot"><img src="/docs/img/features/layout-justified.webp" alt="An album in the justified layout: rows of photos of the same height, each photo keeping its shape, filling the full width." width="1440" height="810" loading="lazy" /></a>

**With aspect, justified**: rows of equal height that fill the width, each photo keeping its shape. The default.

### Masonry

<a href="/docs/img/features/layout-masonry.webp" title="Open the full-size screenshot"><img src="/docs/img/features/layout-masonry.webp" alt="The masonry layout: columns of equal width, photos stacked in each column at their own height." width="1440" height="810" loading="lazy" /></a>

**With aspect, masonry**: columns of equal width; each photo goes into the shortest column, at its own height. Good for portrait and landscape photos mixed together.

### Grid

<a href="/docs/img/features/layout-grid.webp" title="Open the full-size screenshot"><img src="/docs/img/features/layout-grid.webp" alt="The grid layout: columns of equal width, photos keeping their shape, each row starting level under the tallest photo of the row above." width="1440" height="810" loading="lazy" /></a>

**With aspect, grid**: columns of equal width, photos keeping their shape, and every row starting level, under the tallest photo of the row above.

### Square

<a href="/docs/img/features/layout-square.webp" title="Open the full-size screenshot"><img src="/docs/img/features/layout-square.webp" alt="The square layout: small square thumbnails in regular rows, under the album's header and toolbar." width="1440" height="560" loading="lazy" /></a>

**Square thumbnails**: every photo cropped to a square, in a regular grid: the most photos on screen.

### List

<a href="/docs/img/features/layout-list.webp" title="Open the full-size screenshot"><img src="/docs/img/features/layout-list.webp" alt="The list view: one line per photo with a small thumbnail, its title, its type, the date it was taken and its rating." width="1440" height="810" loading="lazy" /></a>

**List view**: one line per photo, with its thumbnail, title, type (photo, video, RAW, live photo, 360°), the date it was taken, file size, rating and flags. Handy to find a photo by its title or date.

### Set the layout

- **For one album**: **Album Settings** (the cog), section **About Album**, **Set photo layout**: Default, or one of the four layouts.
- **For the whole gallery**: **Layout for pictures** in **Settings → General** (justified by default), used by albums left on Default.
- **For many albums at once**: **Photo Layout** in [Bulk Album Edit](/docs/administration/dashboard/#bulk-album-edit).

## Album tiles

Albums show as tiles, or as a list with the **Grid View** and **List View** buttons of the header (**Default album view layout.** in the Settings sets which one comes first).

The shape of album tiles is their **aspect ratio**: **square** by default, or 5/4 (Instagram landscape), 3/2 (landscape), 2/3 (portrait), 4/5 (Instagram portrait) or 16/9. Set it for the whole gallery with **Default aspect ratio for album thumbs** (**Settings → General**, or the Gallery sizes page), or for the sub-albums of one album with **Set album thumbs aspect ratio** in its settings.

## Gallery sizes

How large are tiles and photos, how much space between them? The **Gallery sizes** page answers with a preview: open **Admin**, then the **Gallery sizes** tile (admins only).

<a href="/docs/img/features/gallery-sizes.webp" title="Open the full-size screenshot"><img src="/docs/img/features/gallery-sizes.webp" alt="The Gallery sizes page, with numbered markers: 1 the Albums section (minimum tile width 220, gap 16, aspect ratio square, 2 per row on phones), 2 the Photos section (layout buttons, gap, row height and column widths), 3 the Placeholders section (12 albums, 60 photos, Shuffle), 4 the width presets above the preview of coloured tiles and photos." width="1440" height="1044" loading="lazy" /></a>

1. **Albums**: the **Minimum tile width** of album tiles (they grow to fill the row), the **Gap** between them, their **Aspect ratio**, and how many tiles go **Per row on phones** (1, 2 or 3) <span class="se-tag">SE</span>.
2. **Photos**: the **Gap** between photos, the **Row height (justified)**, and the **Column width** of the masonry, grid and square layouts. The **Layout** buttons choose which layout the preview shows; editing a row switches the preview to its layout.
3. **Placeholders**: the preview uses coloured blocks, not your photos. Set how many **Albums** and **Photos** it shows; **Shuffle** draws new shapes and colours.
4. **Width**: preview the gallery as on a **Phone**, **Tablet**, **Laptop**, **Desktop**, **Wide** screen or **This window**, scaled to fit, with the number of album tiles per row.

Each value has a slider and a number box; double-click a label to go back to its saved value. **Save** applies the changes to the whole gallery at once; **Revert** discards them.

| Control | Setting | Default |
|---|---|---|
| Minimum tile width | **Minimum width of album thumbnails (px)** | 175 |
| Albums gap | **Gap between album thumbnails (px)** | 16 |
| Aspect ratio | **Default aspect ratio for album thumbs** | square |
| Per row on phones | **Number of albums per row on mobile view** <span class="se-tag">SE</span> | 3 |
| Photos gap | **Gap between columns in Square/Masonry/Grid photo layout.** | 12 |
| Row height (justified) | **Heights of rows in Justified photo layout** | 320 |
| Column width (masonry) | **Minimum column width in Masonry photo layout.** | 300 |
| Column width (grid) | **Minimum column width in Grid photo layout.** | 250 |
| Column width (square) | **Minimum column width in Square photo layout.** | 200 |

### Live, on your own photos

To tune sizes on your real gallery instead, open an album, the gallery, the Timeline or search results, press `ctrl`+`k` for the [command palette](/docs/usage/getting-around/#the-command-palette) and choose **Adjust gallery sizes (live)**.

<a href="/docs/img/features/gallery-sizes-live.webp" title="Open the full-size screenshot"><img src="/docs/img/features/gallery-sizes-live.webp" alt="The Gallery sizes (live) panel on the right of an album: the photo layout buttons, gap, row height and column widths; the album's photos re-arrange behind it as values change." width="1440" height="810" loading="lazy" /></a>

A panel opens on the right with the sizes used on this page; the gallery behind it re-arranges as you change them. **Save** keeps them for everyone; closing the panel without saving discards them.
