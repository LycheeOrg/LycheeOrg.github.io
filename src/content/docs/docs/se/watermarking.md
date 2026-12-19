---
title: Watermarking
description: Apply a custom watermark image to uploaded and existing photos.
sidebar:
  order: 8
  badge:
    text: SE
    variant: tip
---

Lychee can stamp your watermark onto the photos visitors see, to deter people from reusing them. The original file is never touched: Lychee makes a watermarked copy of each size of the photo and serves it, depending on who is viewing.

<a href="/docs/img/se/watermark-visitor.webp" title="Open the full-size screenshot"><img src="/docs/img/se/watermark-visitor.webp" alt="A photo as a visitor sees it, with the studio's watermark, © Demo Studio, in its bottom-right corner." width="1440" height="810" loading="lazy" /></a>

## Setting it up

Watermarking needs the PHP Imagick extension, and the `imagick` setting on. **Settings → Diagnostics** warns if either is missing.

The watermark is a photo of your library:

1. Upload the image to use as a watermark: a PNG with a transparent background gives the best results.
2. Open it and copy its **photo ID**, the 24 characters at the end of its address.
3. In **Settings → Watermarker**, paste the ID into `watermark_photo_id` and turn on `watermark_enabled`.

Then fine-tune it on the **Watermark Preview** page (a tile of the admin dashboard): the watermark's image, size, opacity, position and shift, previewed on any photo of your library, before you **Save Settings**.

<a href="/docs/img/se/watermark-preview.webp" title="Open the full-size screenshot"><img src="/docs/img/se/watermark-preview.webp" alt="The Watermark Preview page: on the left the Watermark Image ID, the Size (38%) and Opacity (70%) sliders, the nine Position buttons with Bottom Right selected, the Shift Unit and the horizontal and vertical shifts; on the right the Live Preview of the watermark on a photo of a Highland cow." width="1440" height="810" loading="lazy" /></a>

With **Preview Lychee SE features** on and no licence, the page lets you try settings, but not save them.

:::caution[Doubles your storage usage]
Lychee keeps the original variants and adds a watermarked copy of each one. Watermarking roughly **doubles** the storage used by the photos it is applied to.
:::

## When watermarks are applied

- **At upload**: once `watermark_enabled` is on, every new photo is watermarked, in every size except the placeholder and RAW files (the original only with `watermark_original` on). The upload dialog has an **Apply watermark** switch to skip it for one upload, unless `watermark_optout_disabled` is on.
- **On existing photos**: the **Watermark** button of the album header watermarks the photos directly in the album (not those of its sub-albums), after you confirm with **Apply Watermark**; the **Watermark** button of the photo view watermarks one photo. This runs in the background, and needs the right to edit the album.

## Who sees the watermark

| Setting                               | Description                                                  | Default |
|--------------------------------------------|-------------------------------------------------------------------|---------|
| `watermark_public`                    | Show the watermark to anonymous (guest) viewers.             | on      |
| `watermark_logged_in_users_enabled`   | Show the watermark to logged-in users too.                   | off     |
| `watermark_original`                  | Also generate a watermarked copy of the original file, not just thumbnails/previews. | off |
| `watermark_optout_disabled`           | Prevent uploaders from opting out of watermarking their own uploads. | off |

If neither `watermark_public` nor `watermark_logged_in_users_enabled` applies to the current viewer, they're served the plain, un-watermarked variant — watermarking is about controlling *distribution*, not about restricting access to the photo itself.

## Positioning, scaling & opacity

This works much like the watermark editor in Lightroom: pick an anchor point on the photo, then freely fine-tune from there — scale, opacity, and a separate fine-grained shift off the anchor — rather than being locked to a single fixed corner.

| Setting                          | Description                                                                | Default  |
|----------------------------------------|----------------------------------------------------------------------------|----------|
| `watermark_size`                 | Watermark size as a percentage of the photo's width and height (1–100); the watermark keeps its aspect ratio. | `50`     |
| `watermark_opacity`              | Watermark opacity (1–100). Below ~25 it tends to become barely visible.   | `75`     |
| `watermark_position`             | Anchor point on a 3×3 grid: `top-left`, `top`, `top-right`, `left`, `center`, `right`, `bottom-left`, `bottom`, `bottom-right`. | `center` |
| `watermark_shift_type`           | Whether the fine-tuning shift below is `relative` (% of image size) or `absolute` (pixels). | `relative` |
| `watermark_shift_x` / `_x_direction`   | Horizontal fine-tuning offset from the anchor point, and its direction (`left`/`right`). | `0`, `right` |
| `watermark_shift_y` / `_y_direction`   | Vertical fine-tuning offset from the anchor point, and its direction (`up`/`down`).      | `0`, `up`   |

The shift is applied *after* the anchor positioning and is clamped so the watermark's top-left corner stays inside the photo.

## Keeping the original hidden

| Setting                  | Description                                                                                          | Default |
|---------------------------|--------------------------------------------------------------------------------------------------------|---------|
| `watermark_random_path`  | Give the watermarked file a freshly-randomized path instead of one derived from the original's path. | on      |

With the default (`on`), the watermarked file's URL gives no hint about the original, un-watermarked file's path — so knowing one doesn't help guess the other. This pairs well with [Secure Image Links](/docs/se/aes-links/) if you also want the paths themselves to be unguessable.
