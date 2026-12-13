---
title: Photos
description: Upload, manage, and view photos in Lychee.
sidebar:
  order: 2
---

Lychee supports uploading and managing photos in all major image formats, as well as video files.

## Supported Formats

**Images:** `jpg`, `jpeg`, `png`, `gif`, `webp`, `avif`, `heic`, `heif`, `jxl`

**Videos:** `ogv`, `mp4`, `mpg`, `webm`, `mov`, `m4v`, `avi`, `wmv`

**With Imagick:** PDF files, and camera RAW and PSD files (`nef`, `cr2`, `cr3`, `arw`, `dng`, `orf`, `rw2`, `raf`, `pef`, `srw`, `nrw`, `psd`). RAW files are converted to a displayable image; the untouched file is kept as a separate RAW version, downloadable when `raw_download_enabled` is on.

Further extensions listed in `raw_formats` are accepted and stored without processing.

## Uploading

Photos can be uploaded via:

- **Drag and drop** — drop files directly into the browser; dropping a folder creates matching albums and sub-albums (`folder_upload_enabled`)
- **Upload button** — click the **+** button in the top bar: **Upload Photo**, **Take Photo** (device camera), **Import from Link**, **Import from Server** or **Import from Dropbox**
- **ZIP files** — uploaded ZIP archives are extracted and their content imported (`extract_zip_on_upload`) <span class="se-tag">SE</span>
- **CLI import** — use `php artisan lychee:sync /path/to/import` for batch imports
- **Chunk upload** — large files are automatically split into manageable chunks

## Photo Features

- **Full size and variants** — original files are preserved with optimized variants generated
- **Auto rotation** — photos are automatically rotated based on EXIF orientation data
- **EXIF data decoding** — metadata is extracted and displayed
- **GPS localization** — location data is parsed and shown on the map
- **Slideshow** — view photos in a fullscreen slideshow with navigation
- **Rating** — rate photos from 1 to 5 stars
- **Highlight** — highlight photos in an album; they show up in the Highlighted [smart album](/docs/features/smart-albums/)
- **Live and motion photos** — the video part of Apple Live Photos and Google Motion Photos is kept and played back
- **360° photos** (v8) — photo spheres are detected on upload and shown as an interactive sphere
- **Zoom** (v8) — pinch, wheel or keyboard zoom in the photo view
- **Hotlink protection** — prevent unauthorized embedding of your images

## Photo Management

- Move photos between albums
- Copy photos to multiple albums
- Bulk select and manage multiple photos at once
- Edit titles and descriptions
- Set or modify photo dates
- Tag photos for organization

## Downloading

Individual photos or selections can be downloaded at their original resolution. Albums support ZIP downloads.
