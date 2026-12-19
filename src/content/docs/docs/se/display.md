---
title: Display Options
description: "Lychee SE and Pro options for how albums and photos look and what visitors may see: album headers, highlights, ratings, favourites, Lightroom edits, timeline and downloads."
sidebar:
  order: 7
  badge:
    text: SE
    variant: tip
---

This page gathers the options of the Supporter Edition, and a few of Pro, that change how your gallery looks and what visitors may see or take.

## Enhanced album header

<span class="pro-tag">Pro</span> A full-width header for your albums: the title in large letters, the dates, and an **Open gallery** button that scrolls to the photos.

<a href="/docs/img/se/album-header.webp" title="Open the full-size screenshot"><img src="/docs/img/se/album-header.webp" alt="The enhanced header of the Mountains album: the title MOUNTAINS in large white letters over the header photo, the dates July 2020 - August 2026, and an Open gallery button." width="1440" height="470" loading="lazy" /></a>

Turn on **Enable enhanced album header** in **Settings → Pro**. There you also choose the **Album header size** (half or full screen), and whether to **Display landing title on album header**, the title of your [landing page](/docs/se/landing-page/), at the bottom.

The album needs a header photo: open a photo of the album and choose **Set as header** in its dock. Then, as someone who may edit the album, click **Edit** on the header:

<a href="/docs/img/se/album-header-edit.webp" title="Open the full-size screenshot"><img src="/docs/img/se/album-header-edit.webp" alt="The header in edit mode, with numbered markers: 1 the Save and Set Focus buttons at the top right, 2 the arrows that change the title colour, 3 the buttons that place the title." width="1440" height="405" loading="lazy" /></a>

1. **Save** keeps your changes; **Set Focus** picks the point of the photo that stays in view when the header is cropped (**Done** to confirm).
2. The arrows on each side change the colour of the title: white, black, or one of the five main colours of the header photo.
3. These buttons place the title in a corner or in the centre.

## Highlighted photos

Highlighting photos (the flag, or `s`) is free. Lychee SE and Pro add:

- **Filter highlighted images** <span class="se-tag">SE</span>: the flag button of the album's photo toolbar shows only the highlighted photos;
- **Copy highlighted photo names to clipboard** <span class="se-tag">SE</span>: a button of the album header, for those who may edit the album, copies the titles of the highlighted photos, without extension and separated by commas, for example to send to a lab or paste in a Lightroom search;
- **Who sees highlighted photos** <span class="pro-tag">Pro</span>, in **Settings → Gallery**: `editor` (who may edit the album, the default), `authenticated` (every signed-in user who can open the album) or `anonymous` (everyone who can open it). Admins always see them, and someone who highlights a photo sees the result of their click.

## Ratings

Signed-in users rate photos with one to five stars (free). In **Settings → Photo star rating**, Lychee SE adds how ratings show:

| Setting | |
|---|---|
| **Make photo ratings public** | Visitors who are not signed in see the average rating and the number of votes. |
| **Show ratings only after user has rated** | A user sees ratings only once they have rated the photo, so they are not influenced. |
| **Show rating overlay in full photo view** | The stars over the photo: `always`, on `hover`, or `never`. |
| **Display average rating in full photo view** | The overlay shows the average instead of your own rating. |
| **Show rating on photo thumbnails in album view.** | `always`, on `hover`, or `never`. |

Two smart albums of Lychee SE gather the best-rated photos, in **Settings → Smart & Featured Albums**:

- **Best Pictures**: the photos with the highest average rating (100 by default; photos tied at the cut-off are included);
- **My Best Pictures**: the photos you rated highest (50 by default), for signed-in users.

Like every smart album, they are shown to signed-in users, and to visitors once you make them public.

## Personal favourites

With **Allow visitors to mark pictures as their favourite.** (**Settings → Pro**), every visitor gets a heart on the photo thumbnails. Their favourites are kept in their own browser, not on your server: no account needed. Once they have one, **Favourites** appears in the left menu and the header. With engagement [metrics](/docs/se/statistics/#engagement-metrics) on, you see how many times each photo was marked.

## Lightroom edits

When a photo's file carries the develop settings of Adobe Lightroom, Lychee SE shows them in the photo view: the **Histogram**, then the settings group by group (**Basic**, **Tone curve**, **Colour**, **Detail**…). **Preset** exports them as a Lightroom preset, to apply the same edit to your own photos. Press `d` to show or hide the panel.

<a href="/docs/img/se/lightroom.webp" title="Open the full-size screenshot"><img src="/docs/img/se/lightroom.webp" alt="A photo with its Lightroom edit panel open on the right: the histogram, the Basic settings (white balance, exposure, contrast, highlights, shadows…) as sliders, and the tone curve." width="1440" height="810" loading="lazy" /></a>

| Setting | Default | |
|---|---|---|
| **Show Lightroom edits** | on | The edits are always stored at import; turning this off only hides them. |
| **Who sees Lightroom edits** | owner | `guest`, `authenticated`, `owner` (of the album) or `admin`. |
| **Who can export Lightroom presets** | owner | `none`, `guest`, `authenticated`, `owner` or `admin`; only people who see an edit can export it. |

## Gallery layout

| Option | Setting | |
|---|---|---|
| Tags on thumbnails | **Display the tags on the photo thumbnail in the album view** (Gallery) | Shows each photo's tags on its thumbnail, when thumbnails show the title. |
| Albums per row on phones | **Number of albums per row on mobile view** (Gallery) | 1, 2 or 3 album tiles per row on a phone; also on the **Gallery sizes** page of the admin dashboard. |
| Custom album URLs | **Album Settings → About Album**, with Expert Mode on | Give an album a readable address, such as `/gallery/summer-2026`: lowercase letters, digits, `-` and `_`. |

### Timeline and Flow

- **Timeline** (**Settings → Timeline**): how photos and albums are grouped in timelines (by year, month, day or hour), the date formats of their headings, and per album, a timeline other than Default or Disabled. See [Timeline](/docs/features/timeline/).
- **Date scrubber** (**Settings → Timeline**): the date formats of the year, month and hour labels of the scrubber (the day format is free), and the size, reach and strength of its magnifying lens.
- **Flow**: whether albums join Flow automatically or by opt-in, compact mode, and how each card looks. See [Flow](/docs/features/flow/).

## Downloads and privacy

| Setting | Category | |
|---|---|---|
| **Disable the download of** thumbs, HiDPI thumbs, Medium, HiDPI Medium | Permissions | Removes these sizes from the download dialogs, for everyone. |
| **Disable details and overlay panels in front-end.** | Privacy Options | Hides the photo details, the overlay and the information button, for everyone, admins included. The data stays available to the API. |
| **Do not show the photo title to anonymous users.** | Privacy Options | Visitors who are not signed in no longer see photo titles; signed-in users still do. |

Removing sizes from the download dialogs is not a protection: to keep visitors from taking your photos, turn off **Downloadable** and **Original** in the album's [visibility](/docs/usage/sharing/#who-can-see-an-album), and add a [watermark](/docs/se/watermarking/).
