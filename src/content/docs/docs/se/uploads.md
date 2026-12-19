---
title: Uploads & Library
description: "Lychee SE upload and library tools: guest uploads, ZIP archives, auto-resized originals, colour palettes and the duplicate finder."
sidebar:
  order: 8
  badge:
    text: SE
    variant: tip
---

## Guest uploads

Let visitors who are not signed in upload photos into an album: a client sending their own pictures, guests of an event sharing theirs.

1. Open the album's **Album Settings** (the cog), section **Visibility**.
2. Turn on **Public**, then **Allow uploads**: "Anonymous users can upload photos to this album." Add **Password protected** to limit it to the people you give the password to.

Visitors then get **Upload Photo** in the album's **Add** menu (the **+** of the header). Their photos:

- belong to the owner of the album, and count against the owner's [quota](/docs/se/users/#upload-quotas);
- follow the **Upload trust level applied to anonymous (guest) uploads.** (**Settings → Users Management**). With `check`, the default, they stay hidden from everyone but the owner and the admins until an admin approves them;
- are refused when they duplicate a photo already in the library.

Admins approve the photos waiting for it on the **Moderation** page (left menu or admin dashboard), tab **Pending**: tick them, then **Approve Selected** or **Delete Selected**. **History** lists what was approved or deleted. In an album, admins can also right-click a photo and choose **Approve**.

The other trust levels: `trusted` makes guest uploads visible at once; `monitor` and `trust_but_verify` do too, and with [sensitive content detection](/docs/se/nsfw-classification/) on, their photos are scanned and may be held for review, depending on what is found.

## ZIP archives

With **Extract uploaded zip file and import content.** (**Settings → Image Processing**, on by default), a `.zip` file you upload is unpacked on the server:

- if the archive holds photos at its top level, it becomes one new album, named after the date and the archive's name (for example *20261219 Wedding*);
- otherwise each top-level folder is imported into the album you uploaded into, and the folders inside become sub-albums.

The extraction runs in the background (**Jobs** shows it as *Extracting*). [Renaming rules](/docs/se/renamer/) apply to the photos and album names, duplicates are imported again, and the archive is deleted once extracted without error. Limits on the size, the number of files and the compression ratio of archives protect the server from "zip bombs"; with Expert Mode on, they are in the same section of the Settings.

In every edition, dropping a folder on the upload dialog also creates albums from its folders.

## Auto-resize originals

Shrink originals larger than you need, to save space: at upload, a photo whose long or short side exceeds your limits is rewritten at the size of the limits.

:::caution
The full-size file is **not kept** and cannot be restored. This applies even when **Keep Original image untouched** is on.
:::

In **Settings → Image Processing**, with Expert Mode on:

| Setting | Default | |
|---|---|---|
| **Resize the original image at upload when it exceeds the limits below.** | off | Turns it on. |
| **Maximum length of the longest side of the original image (px).** | 3840 | 0: no limit on this side. |
| **Maximum length of the shortest side of the original image (px).** | 2160 | 0: no limit on this side. |
| **Update the stored checksum after resizing.** | off | The checksum of the upload is always kept, for duplicate detection. |
| **Allow resizing photos already in the library.** | off | Lets the Maintenance page resize the existing photos. |

Never resized: videos, RAW files, GIFs and animated images, 360° photos, photos imported as symbolic links, and photos [on sale](/docs/webshop/products/) or already sold. JPEG, PNG and WebP are always supported; AVIF, HEIC and JXL with Imagick.

For the photos already in your library, **Maintenance → Resize originals** resizes them in batches, as does `php artisan lychee:resize-originals` (with `--dry-run` to see what it would do).

## Colour palettes

With **Extract the 5 most used colours from the image.** (**Settings → Image Processing**), Lychee finds the five main colours of each new photo. They show in the photo's details: hover a colour for its hex code, click to copy it. The [enhanced album header](/docs/se/display/#enhanced-album-header) offers them as title colours.

Search by colour with `colour:` (or `color:`) followed by a colour name or a hex code, such as `colour:teal` or `colour:#1e90ff`. For photos uploaded before you turned it on, **Maintenance → Missing Palettes** creates them.

## Duplicate finder

On the **Maintenance** page, the **Duplicates** card counts the photos uploaded twice (**Load counts**), and **Show duplicates** lists them, found by their checksum: an identical file. Lychee SE adds two conditions to that list:

- **Title must match.**: photos with the same title, whatever their file, for example the same shot exported twice;
- **Must be in the same album.**: only duplicates within one album.

You can also untick **Checksum must match.**; at least the checksum or the title must stay ticked.
