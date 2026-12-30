---
title: Photos
description: Upload photos, view them full size, read their details, zoom, edit their information, and work on many photos at once.
sidebar:
  order: 2
---

## Upload photos

Open the album that should receive the photos, then:

- click **Add** (`+`) › **Upload Photo**, or press `u`, and click the panel to choose files; or
- drag files from your computer anywhere onto the page; or
- paste an image you copied.

<img src="/docs/img/usage/upload.webp" alt="The upload panel: Click here to select files to upload (or drag files to the page)." width="560" height="299" loading="lazy" />

The upload starts at once and the panel counts the files (*Uploaded: 3 / 12*). Large files are sent in pieces, so they get through size limits of the web server. When everything is in, click **Close**. Photos uploaded from the gallery itself, outside any album, land in *Unsorted*.

- **Folders**: drag a folder onto the page to create an album for it, with sub-albums for its sub-folders (when your administrator allows folder uploads).
- **Apply watermark** <span class="se-tag">SE</span>: when watermarking is set up, this switch in the panel decides whether the new photos get the watermark. See [Watermarking](/docs/se/watermarking/).
- **ZIP files** <span class="se-tag">SE</span>: an uploaded ZIP archive is unpacked and its photos imported, when `extract_zip_on_upload` is on.

The **Add** menu has more ways in:

- **Take Photo**: uses the camera of your device (the gallery must be served over HTTPS);
- **Import from Link**: paste the direct links of photos, one per line;
- **Import from Server** (administrators): pick a folder on the server and click **Synchronize**. Options let you delete the original files, link the files instead of copying them, skip photos already in the gallery, read the metadata of existing files again, and remove the photos and albums that are no longer in the folder;
- **Import from Dropbox**, when a Dropbox key is configured.

For large libraries, the command line imports a whole folder tree: `php artisan lychee:sync /path/to/photos`.

## The photo view

Click a photo to open it.

<a href="/docs/img/usage/photo-view.webp" title="Open the full-size screenshot"><img src="/docs/img/usage/photo-view.webp" alt="The photo view, with numbered parts: the back button, the header buttons, the dock of editing buttons over the photo, and the About panel on the right." width="1440" height="810" loading="lazy" /></a>

1. **Back** (`esc`): returns to the album.
2. **Start slideshow** (`space`).
3. **Edit Photo** (`e`): see [Edit a photo](#edit-a-photo).
4. **Show information** (`i`): opens the [About](#photo-information) panel.
5. **Share Photo**, and **Share Card** for a QR code of the photo.
6. **The dock**, over the photo, for those who may edit it: **Highlight**, **Set as album header**, **Rotate**, **Move**, **Delete**, and when they are turned on, **Scan for faces**, **Watermark** <span class="se-tag">SE</span> and **Pick** / **Reject** <span class="pro-tag">Pro</span>.
7. **About**: the details of the photo.

The header also has **Open original**, to see the file as it was uploaded, and **Download**, which offers every size Lychee keeps (and the video part of a live photo). Depending on the photo and on your rights, it also shows:

- a badge for its [Content Credentials](/docs/features/content-credentials/), a signed record of how the file was made;
- **Comments on this photo** <span class="pro-tag">Pro</span>: see [Comments](/docs/se/comments/);
- **Versions** <span class="se-tag">SE</span>: see [Photo Versions](/docs/se/photo-versions/).

To go to the next or previous photo, press the arrow keys, click the arrows that appear at the sides of the photo, or swipe on a touch screen. Press `o` to cycle the text shown over the photo: the EXIF data, the description, the date taken, or nothing.

Right-click the photo for a short menu: **Zoom**, **Download**, **Copy to …**, **Move**, **Rotate**, **Set Album Header**, **Set Album Cover**, **Highlight** and **Delete**.

## Photo information

<img src="/docs/img/usage/photo-details.webp" alt="The About panel: title, size, dates, description, tags, albums, EXIF data and a map of the location." width="400" height="754" loading="lazy" />

The **About** panel (`i`) lists everything Lychee knows about the photo: its title, resolution and file size; when it was uploaded and when it was taken; its description, tags and albums; the camera, lens, aperture, shutter speed, focal length and ISO; the location on a small map; the licence; the number of visits and downloads; the ratings; and the people recognised in it.

## Zoom and pan

<a href="/docs/img/usage/photo-zoom.webp" title="Open the full-size screenshot"><img src="/docs/img/usage/photo-zoom.webp" alt="A photo zoomed in, with the minimap at the top left (1) showing which part of the photo is on screen." width="1440" height="810" loading="lazy" /></a>

- Press `z` to zoom to twice the size and back, `+` and `-` to zoom in and out, `0` or `esc` to go back to the whole photo.
- With a mouse, hold `ctrl` and turn the wheel; on a trackpad or a touch screen, pinch.
- Drag the photo to move around.
- The **minimap** (1) shows the zoom level and the part of the photo on screen: click it to jump to a place, or drag its rectangle.

## Edit a photo

Click **Edit Photo** (the pencil) or press `e`.

<a href="/docs/img/usage/photo-edit.webp" title="Open the full-size screenshot"><img src="/docs/img/usage/photo-edit.webp" alt="The photo editor: Set Title, Set Description, Set Tags, Set Upload Date, Set Taken Date, 360° photo, Set License and the Save button." width="1040" height="640" loading="lazy" /></a>

- **Set Title** and **Set Description**.
- **Set Tags**: choose existing tags or type new ones. See [Tagging](/docs/features/tagging/).
- **Set Upload Date**.
- **Set Taken Date**: tick the box to replace the date from the camera; Lychee then marks the date with a `*`. Untick it and save to go back to the original date.
- **Set Location**: tick the box to set, change or remove the GPS position of the photo. Click the map or drag the marker to fill **Latitude** and **Longitude**, or type them as decimal degrees and the marker follows; **Altitude**, in metres, is optional, and **Remove location** clears the position. Lychee then marks the location with a `*`, and looks up the place name again when `location_decoding` is on. Untick the box and save to go back to the position read from the file; the file itself is never changed. This row only shows when GPS coordinates are displayed (`gps_coordinate_display` and `display_exif_data` on).
- **360° photo**: shows the photo as a sphere you can look around in.
- **Set License**.
- **Set Watermark** <span class="se-tag">SE</span>: **Automatic**, **Light** or **Dark**, when light and dark watermarks are set up. See [Light and dark watermarks](/docs/se/watermarking/#light-and-dark-watermarks).

Click **Save**. To turn a photo, use **Rotate** in the dock. To replace its image with a new edit, see [Photo Versions](/docs/se/photo-versions/) <span class="se-tag">SE</span>.

## Rate and highlight

- **Rating**: when stars show at the bottom of the photo view, click one, or press `1` to `5`; `0` removes your rating. The [smart albums](/docs/features/smart-albums/) collect the photos by stars.
- **Highlight**: press `s` or click **Highlight** (the flag). Highlighted photos appear in the *Highlighted* smart album. A photo is highlighted in one album at a time: highlighting it here does not highlight it in its other albums.

## Work on several photos

<img src="/docs/img/usage/photo-selection.webp" alt="Three photos selected in an album, and the menu of the selection: Highlight Selected, Tag Selected, License Selected, Scan Selected for Faces, Copy Selected to, Move Selected, Delete Selected, Download Selected." width="760" height="770" loading="lazy" />

Select photos in an album:

- hold `ctrl` (`cmd` on macOS) and click each photo;
- hold `shift` and click to select everything between two photos;
- drag a box around them, starting from an empty part of the page;
- press `ctrl`+`a` to select them all.

On a touch screen, tap **Toggle selection mode** in the header first, then tap the photos. Press `esc` to clear the selection.

Right-click the selection for **Highlight Selected**, **Tag Selected**, **License Selected**, **Copy Selected to …** (the photos then belong to the other album too, without a second copy of the files), **Move Selected**, **Delete Selected** and **Download Selected** (a ZIP file). With culling turned on <span class="pro-tag">Pro</span>, the menu can also pick, reject and colour-label the selection. You can also press `m` to move or `delete` to delete the selection.

Right-clicking a single photo adds **Set Album Cover**, **Set Album Header** and **Rename**.

## Supported formats

**Images:** `jpg`, `jpeg`, `png`, `gif`, `webp`, `avif`, `heic`, `heif`, `jxl`

**Videos:** `ogv`, `mp4`, `mpg`, `webm`, `mov`, `m4v`, `avi`, `wmv`

**With Imagick:** PDF files, and camera RAW and PSD files (`nef`, `cr2`, `cr3`, `arw`, `dng`, `orf`, `rw2`, `raf`, `pef`, `srw`, `nrw`, `psd`). RAW files are converted to a displayable image; the untouched file is kept as a separate RAW version, downloadable when `raw_download_enabled` is on. Further extensions listed in `raw_formats` are accepted and stored without processing.

## What Lychee does with your photos

- **Keeps the original** and creates smaller versions for fast display.
- **Rotates** photos according to the orientation recorded by the camera.
- **Reads the EXIF data**: camera, lens, settings, date taken, and the GPS position, which places the photo on the [map](/docs/features/map/).
- **Live and motion photos**: the video part of Apple Live Photos and Google Motion Photos is kept and played back.
- **Checks the [Content Credentials](/docs/features/content-credentials/)** (C2PA) of files that carry them.
- **360° photos**: photo spheres are recognised on upload and shown as a sphere.
- **Hotlink protection**: other websites cannot embed your images without permission.
