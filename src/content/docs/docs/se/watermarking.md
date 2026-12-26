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

Changing the watermark's image or look (size, opacity, position, shift, light and dark) applies to the photos watermarked from then on: new uploads, and sizes the **Watermark** button fills because they have no watermarked copy yet. Existing watermarked copies are kept as they are.

## Light and dark watermarks

A light watermark disappears on bright photos, a dark one on dark photos. Give Lychee a dark version of your watermark too, and it picks the one that stands out on each photo.

1. Upload the dark version, with the same aspect ratio as the light one, and copy its photo ID.
2. In **Settings → Watermarker**, paste the ID into `watermark_photo_id_dark` and turn on `watermark_auto_color`.

| Setting                    | Description                                                                                                  | Default |
|----------------------------|--------------------------------------------------------------------------------------------------------------|---------|
| `watermark_auto_color`     | Choose the light or dark watermark automatically.                                                            | off     |
| `watermark_photo_id_dark`  | Photo ID of the dark watermark. Empty: the light watermark (`watermark_photo_id`) is always used.            | empty   |
| `watermark_dark_threshold` | Brightness from which the dark watermark is used, from 0 (black) to 100 (white). Lower values use the dark watermark more often; `100` never picks it. | `55` |

Lychee measures the mean brightness of the area under the watermark on the largest watermarked size of the photo. When it is brighter than the threshold, the photo gets the dark watermark, otherwise the light one. All sizes of a photo get the same watermark.

**Per photo**: where the automatic choice is wrong, open **Edit Photo** and set **Set Watermark** to **Light** or **Dark** (**Automatic** is the default). Saving a new value watermarks the photo's copies again, in the background. The row shows while `watermark_auto_color` is on and a dark watermark is set. If a copy kept its old watermark, save another value and then the one you want: saving an unchanged value does nothing.

**Preview**: the Watermark Preview page has a **Dark Watermark Image ID** field under the **Watermark Image ID**. While `watermark_auto_color` is on and a dark image is loaded, the **Watermark in preview** switch shows the **Automatic** choice, or the **Light** or **Dark** watermark, and a line under it gives the measured brightness and the result, for example *Brightness under the watermark: 71 % (threshold 55 %) → dark watermark*. The browser measures the size it displays, so the result can differ slightly from the one on your photos; for photos it cannot read, such as those stored on S3, Automatic shows the light watermark. `watermark_auto_color` and the threshold are set in **Settings → Watermarker**, and a photo's own **Set Watermark** choice is not applied in the preview.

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
