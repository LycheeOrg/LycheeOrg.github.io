---
title: Photo Versions
description: Upload a new edit of a photo and keep the previous ones in Lychee SE. Compare versions, download them, or go back to an older one.
sidebar:
  order: 9
  badge:
    text: SE
    variant: tip
---

You edited a photo again and want to replace the one in your gallery. With versions, the new file takes the place of the old one: the photo keeps its title, tags, ratings, albums and link, and the previous image is kept as an older version.

Visitors only ever see the current version.

## Turn versions on

An administrator turns on **Keep versions of re-uploaded photos** in **Settings → Image Processing**. It is off by default, and applies to every album.

Turning it off stops new versions from being made. Existing ones are kept and can still be managed.

## Who can do what

| | Visitors | Users who can edit the photo | Owner of the photo | Administrators |
|---|---|---|---|---|
| See the current version | Yes | Yes | Yes | Yes |
| List, compare and download older versions | No | Yes | Yes | Yes |
| Make an older version current, delete one | No | Yes | Yes | Yes |
| Upload a new version | No | No | If their [upload trust level](/docs/usage/users/#upload-trust-levels) is `trusted` | Yes |

- **Users who can edit the photo** are those an album containing it is [shared](/docs/usage/sharing/#share-with-users) with, with the right to edit. The owner also needs the right to edit, on their account, to manage older versions.
- Visitors who [upload into an album](/docs/se/uploads/#guest-uploads) never replace a photo: theirs is added next to it.

## Add a version

### By uploading a file with the same name

Upload the new file into the album of the photo. When **one** photo directly in that album has the same name, the file becomes its new version, and the upload panel says **New version** instead of **Finished**.

The name of the file is compared with the **title** of the photo, without the extension: `DSC1.jpg` becomes a new version of a photo titled `DSC1`. Upper and lower case count. This also works for imports and `php artisan lychee:sync`.

A new photo is added, as usual, when:

- you gave the photo another title;
- several photos of the album have that name;
- one is a photo and the other a video;
- you upload to *Unsorted*, or to a smart or tag album.

### From the photo view

Whatever the name of the file, open the photo, then right-click it and choose **Upload a new version**, or click **Versions** in the header, then the upload button. The file must be of the same kind: a photo for a photo, a video for a video.

A file already in your library, even as an older version, is a duplicate: no version is made.

## Compare, restore, delete

In the version 8 interface, **Versions** in the header of the photo view opens the list of versions, the current one first, and compares the last two with a before/after slider.

<a href="/docs/img/se/photo-versions.webp" title="Open the full-size screenshot"><img src="/docs/img/se/photo-versions.webp" alt="Two versions of a photo compared: the duller version 1 on the left of the slider, the current one on the right. Beside them, the Versions list with the buttons to compare, download, make current and delete version 1, and the upload button at the top." width="1440" height="810" loading="lazy" /></a>

For each older version:

- **Compare**: the older version on one side, the current one on the other. Drag the handle, choose other versions above each side, or put one above the other. Videos cannot be compared.
- **Download**.
- **Make current**: the current image becomes version 1.
- **Delete**: its files are deleted. This cannot be undone.

To delete the current version, make another one current first. Deleting the photo deletes all its versions.

## What changes with the image

| Kept | Read again from the new file |
|---|---|
| Title, description, tags, licence, owner | Camera, lens and exposure |
| Albums, ratings, highlight, culling labels | Date taken, even if you had changed it |
| Statistics, [comments](/docs/se/comments/), price in the webshop | Location, even if you had changed it |
| The RAW file, when the new file is not a RAW | [Lightroom edits](/docs/se/display/#lightroom-edits), [colour palette](/docs/se/uploads/#colour-palettes), [Content Credentials](/docs/features/content-credentials/) |

The people recognised in the photo are removed, and the new image is scanned again if automatic scans are on. The same happens when you make an older version current.

Customers of the [webshop](/docs/webshop/overview/) keep the file they bought.

## Storage

Every version counts towards the storage figures and the [quota](/docs/se/users/#upload-quotas) of the owner. Lychee sets no limit on their number, and never deletes old versions by itself.

Rotating or resizing a photo makes no version: it changes the current one.
