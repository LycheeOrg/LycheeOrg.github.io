---
title: Albums
description: Create albums, find your way around an album, change its settings, and move, merge, download or delete albums.
sidebar:
  order: 1
---

Albums are how you organise photos in Lychee. There is no limit on how many you create or how deep you nest them, and a photo can be in several albums at once.

## Create an album

1. In the gallery, click **Add** (`+`) at the top right and choose **New Album**, or press `n`. To create an album *inside* another one, do the same from that album.
2. Type a title and click **Create Album**.

<img src="/docs/img/usage/add-menu.webp" alt="The Add menu: Upload Photo, Take Photo, Import from Link, Import from Server, New Album, New Tag Album, New Person Album." width="350" height="316" loading="lazy" />
<img src="/docs/img/usage/new-album.webp" alt="The new album dialog with its title field and the Create Album button." width="560" height="295" loading="lazy" />

A new album is **private**: only you can see it until you change its [visibility](/docs/usage/sharing/#who-can-see-an-album).

The same menu also creates two kinds of albums that fill themselves:

- **New Tag Album**: shows every photo carrying the tags you choose. See [Tagging](/docs/features/tagging/#tag-albums).
- **New Person Album**: shows every photo of the people you choose, when facial recognition is on. See [Facial Recognition](/docs/features/facial-recognition/).

You can also drag a folder from your computer onto the gallery: Lychee creates an album for it, with a sub-album for each sub-folder, and uploads the photos (when your administrator allows folder uploads).

## Inside an album

<a href="/docs/img/usage/album-page.webp" title="Open the full-size screenshot"><img src="/docs/img/usage/album-page.webp" alt="An album page, with numbered parts: the header photo, the settings button, the row of album buttons, the filters, the layouts, the album tree and the date scrubber." width="1440" height="810" loading="lazy" /></a>

1. **Header**: the title and the dates of the album over a header photo. You choose the photo in the [settings](#album-settings), or with **Set as album header** in the photo view. An album with geotagged photos can show a [map](/docs/features/map/) instead.
2. **Album Settings** (`i`): title, description, sorting, layout, visibility, sharing and more. See [Album settings](#album-settings).
3. **Album buttons**: actions on the whole album. Each one appears only when it applies:
   - **Scan for faces**, when facial recognition is on;
   - **Start slideshow** (`space`);
   - **Map**, when photos of the album have a location;
   - **Frame**, a full-screen slideshow of this album;
   - **Statistics** <span class="se-tag">SE</span>: the cameras, lenses and settings used in this album;
   - **Embed Album**: code to show the album on another website, for public albums;
   - **Share Card**, a QR code of the album, and **Share Album**, its link;
   - **Download Album**, as a ZIP file.
4. **Filters**: show only some of the photos:
   - **Filter by tags**: choose tags, and whether a photo needs *any* of them or *all* of them;
   - **Filter highlighted images** <span class="se-tag">SE</span>: only the highlighted photos;
   - **Filter by N stars or higher**: click a star to keep the photos rated that much or more, click it again to clear;
   - with culling <span class="pro-tag">Pro</span>: by colour label, and by *Picked*, *Rejected* or *Unflagged*.
5. **Layouts**: **Square thumbnails**, **With aspect, justified**, **With aspect, masonry**, **With aspect, grid** and **List view**.
6. **Album tree**: all your albums as a tree. **Expand all** and **Collapse all** open and close every branch. Open the tree with the round button at the bottom left of the page; close it with the button at its top right.
7. **Date scrubber**: a rail of dates on the right. Click or drag it to jump to a date. Show or hide it with the calendar button in the header or with `d`. It appears in albums sorted by date that contain only photos or only sub-albums.

The header shows where you are, for example *Travel › Europe*: click a level to go back up, or the house to go back to the gallery.

## Albums within albums

<a href="/docs/img/usage/sub-albums.webp" title="Open the full-size screenshot"><img src="/docs/img/usage/sub-albums.webp" alt="The Travel album, which holds three sub-albums: Europe, New York and Iceland." width="1440" height="640" loading="lazy" /></a>

An album can hold photos, other albums, or both. To create a sub-album, open the album and choose **Add** (`+`) › **New Album**. To put an existing album inside another one, use **Move** in its [right-click menu](#right-click-an-album) or the **Move Album** section of its settings.

## Album settings

Click **Album Settings** (the cog at the top right of an album) or press `i`. The settings open on top of the album, and the list on the left jumps to each section. **Changes are saved automatically**; close the settings with the cross at the top right.

<a href="/docs/img/usage/album-settings.webp" title="Open the full-size screenshot"><img src="/docs/img/usage/album-settings.webp" alt="The album settings: the list of sections on the left, and the About Album section with the title, the description, the sorting and the layouts." width="920" height="690" loading="lazy" /></a>

- **About Album**: the title and the description; how the photos and the sub-albums are sorted (**Order photos by**, **Order albums by**, ascending or descending); the shape of the album thumbnails (**Set album thumbs aspect ratio**); the layout of the photos (**Set photo layout**, see [Layouts & Gallery Sizes](/docs/features/layouts/)); and whether the [date scrubber](/docs/features/timeline/) shows (**Date scrubber**: Default, Enabled or Disabled). With comments turned on <span class="pro-tag">Pro</span>, it also decides whether the album takes [comments](/docs/se/comments/).
- **Visibility**: who can see the album, with or without a password. See [Sharing](/docs/usage/sharing/#who-can-see-an-album).
- **Move Album**: choose an album to move this one into.
- **Tracks**: add GPX tracks with **Add tracks...**; they are drawn on the album's [map](/docs/features/map/).
- **Share Album**: give other users access to the album. See [Sharing](/docs/usage/sharing/#share-with-users).
- **Danger Zone**: type the title of the album to confirm, then click **Delete Album and Photos**.

Switch on **Expert Mode** at the top of the list for more options: the header photo (**Set album header**: a photo, **Use compact header** or **Use map header**), the cover photo (**Set album cover**), the licence and the copyright, the timeline mode of the album and of its photos, the album's tags, a friendly address <span class="se-tag">SE</span>, and **Transfer ownership** of the album to another user.

## Right-click an album

<img src="/docs/img/usage/album-context-menu.webp" alt="The menu of an album: Open in a new tab, Rename, Scan for Faces, Merge, Move, Pin, Delete, Download." width="360" height="400" loading="lazy" />

Right-click an album tile for:

- **Open in a new tab**;
- **Rename**;
- **Merge**: moves the photos and sub-albums of this album into another album you choose, then removes the emptied album;
- **Move**: puts the album inside another album;
- **Pin** / **Unpin**: pinned albums are shown first, under *Featured Albums*;
- **Delete** and **Download**.

To act on several albums at once, select them first: hold `ctrl` (`cmd` on macOS) and click each one, hold `shift` and click to select a range, drag a box around them, or press `ctrl`+`a` for all. Right-click the selection for **Merge Selected**, **Move Selected**, **Delete Selected** and **Download Selected**. Press `esc` to clear the selection.

## Download an album

Click **Download Album** among the album buttons and choose a size: the originals, or smaller copies (medium, small or thumbnail). Lychee sends a ZIP file. When `download_archive_chunked` is on, large downloads are split into several numbered ZIP files of `download_archive_chunk_size` photos each (300 by default).

## Options at a glance

- Unlimited albums, nested as deep as you like
- Cover photo and header photo of your choice, a compact header, or a map header
- Sorting of photos and sub-albums by date, title and more, per album
- Thumbnail aspect ratio and photo layout (square, justified, masonry, grid, list), per album: see [Layouts & Gallery Sizes](/docs/features/layouts/)
- Timeline: photos and sub-albums grouped under dates; per-album granularity <span class="se-tag">SE</span>
- Filters by tags, rating, highlight <span class="se-tag">SE</span>, colour label and pick status <span class="pro-tag">Pro</span>
- Tags on albums (see [Tagging](/docs/features/tagging/))
- Friendly addresses such as `/gallery/your-slug` <span class="se-tag">SE</span>
- Embedding on other websites
