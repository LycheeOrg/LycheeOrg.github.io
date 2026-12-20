---
title: Frame
description: Use Lychee as a digital photo frame display.
sidebar:
  order: 8
---

Frame turns Lychee into a digital photo frame: opening `/frame` goes fullscreen and cycles through random photos one at a time, each shown centered over a blurred, full-bleed copy of itself.

<a href="/docs/img/features/frame.webp" title="Open the full-size screenshot"><img src="/docs/img/features/frame.webp" alt="Frame showing a photo over a blurred copy of itself, with the clock and the photo information." width="1440" height="810" loading="lazy" /></a>

## How it works

- Each cycle picks a random photo — from a specific album if `random_album_id` is configured, or otherwise from every photo you're allowed to search across the whole gallery.
- Videos are skipped: if a random pick turns out to be a video, Frame retries (up to 5 times) before giving up for that cycle.
- Sensitive (NSFW) photos are excluded automatically when `hide_nsfw_in_frame` — a [Sensitive Albums setting](/docs/getting-started/settings/#sensitive-albums) — is enabled.
- Press `Esc`, or use the on-screen back button, to exit fullscreen and return to wherever you started Frame from.

## Accessing Frame

- Frame is reached at `/frame`, or via its entry in the left menu.
- An album's header also offers a Frame button, which opens `/frame/{albumId}` and draws photos from that album only. With `mod_frame_include_subalbums` on, album frames also draw from the album's sub-albums.
- The menu entry is only shown when `mod_frame_enabled` is on **and** the current user can access the album configured by `random_album_id`. If that album is private and the viewer isn't logged in (or lacks the rights), the menu entry disappears for them — even though the route itself would still work for someone who does have access.
- By default, `random_album_id` points at the built-in [Highlighted smart album](/docs/features/smart-albums/) (your starred photos). Set it to any album ID to restrict Frame to that album, or clear it to draw from every searchable photo in the gallery.

## Settings

| Setting              | Description                                                                 | Default       |
|------------------------|---------------------------------------------------------------------------------|-----------------|
| `mod_frame_enabled`  | Master toggle for Frame mode.                                               | on            |
| `random_album_id`    | Album ID used as the photo source. Leave empty to draw from all searchable photos. | `highlighted` |
| `mod_frame_refresh`  | Seconds between photo changes.                                              | `30`          |
| `mod_frame_include_subalbums` | Album frames also draw photos from the album's sub-albums.        | off           |

`hide_nsfw_in_frame`, under [Sensitive Albums](/docs/getting-started/settings/#sensitive-albums), additionally controls whether sensitive photos can appear in the rotation.

## Clock and photo information

Frame can show two optional boxes over the photo:

- a **clock box** with the current time (`24h` or `12h`) and/or date, from the device clock;
- an **info box** with the photo title, the albums holding the photo (in frames drawing from the whole gallery or from sub-albums) and EXIF data (exposure, camera and lens, date taken).

Both are off by default. The `mod_frame_clock_*` and `mod_frame_info_*` settings (Frame category, free on every edition) set what each box shows, its corner (`center` is also allowed for the clock), background colour, background opacity and box opacity. Each of them can be overridden per device by a URL parameter named after the setting without `mod_frame_`, for example `/frame?clock_time_enabled=1&clock_position=top_right`. The info box follows the privacy rules of the photo view (`file_name_hidden`, `display_exif_data`).

## Building a custom frame client

Besides the built-in fullscreen view, Lychee also exposes a `Photo::random` endpoint (see the [API reference](/docs/administration/api/)) that returns a full photo resource — not just an image URL — using the same random-selection logic (album source, video skipping, NSFW exclusion) as the built-in Frame. This is meant for driving your own external photo-frame client, for example on a Raspberry Pi or another dedicated display, when you need more than a bare image URL.

## Use Cases

- Digital photo frame displays on dedicated screens
- Waiting room or reception area photo slideshows
- Gallery exhibition displays
