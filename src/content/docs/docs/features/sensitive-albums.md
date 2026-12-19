---
title: Sensitive Albums
description: Flag an album as sensitive to blur it, gate it behind a warning, and exclude it from smart albums, search, and more.
sidebar:
  order: 2
---

Any album can be flagged **sensitive**. This is a built-in feature — toggled directly in the album's settings. A sensitive album gets blurred in listings, can be gated behind a click-to-consent warning, and is excluded by default from smart albums, tag and person albums, search, RSS, the timeline, the map, Frame, Flow, the landing page and the sitemap.

## Marking an album as sensitive

- **Manually** — open the album's **Album Settings** (the cog), section **Visibility**, and turn on **Sensitive**: the same place where you make an album public, hidden or password protected (see [Sharing](/docs/usage/sharing/#who-can-see-an-album)).
- **Automatically** — [NSFW Classification](/docs/se/nsfw-classification/) can mark an album as sensitive on its own when a "sensitive"-tier finding is detected in one of its photos.
- **Recursively** — sub-albums of a sensitive album are treated as sensitive too, without needing the flag set on each of them individually. Marking a sub-album of an already-sensitive album is skipped, since the parent already covers it.

## What viewers see

With the warning turned on, a visitor opening a sensitive album first sees this, over the album:

<a href="/docs/img/features/sensitive-warning.webp" title="Open the full-size screenshot"><img src="/docs/img/features/sensitive-warning.webp" alt="The sensitive content warning: a dark red screen over the album with the heading Sensitive content, the text This album contains sensitive content which some people may find offensive or disturbing., and Tap to consent." width="1440" height="810" loading="lazy" /></a>

With **Blur background instead of dark red opaque.** on, the album shows blurred behind the same text:

<a href="/docs/img/features/sensitive-warning-blur.webp" title="Open the full-size screenshot"><img src="/docs/img/features/sensitive-warning-blur.webp" alt="The same warning over a blurred view of the album: its header photo and first photos show through, out of focus." width="1440" height="810" loading="lazy" /></a>

These settings are in **Settings → Sensitive**:

| Behavior                  | Setting                    | Default | Effect when on                                                                 |
|-------------------------------|---------------------------------|---------|--------------------------------------------------------------------------------------|
| List sensitive sub-albums    | `nsfw_visible`               | on      | Sensitive sub-albums still appear in listings (blurred, see below). When off, they're omitted from listings entirely. |
| Blur the cover thumbnail    | `nsfw_blur`                   | off     | The album's thumbnail/cover is blurred wherever it's listed.                       |
| Warn guests on open          | `nsfw_warning`                | off     | Anonymous visitors get a click-to-consent overlay the first time they open the album. |
| Warn logged-in users on open | `nsfw_warning_admin`          | off     | Same, but for authenticated users — set independently from the guest setting.       |
| Custom warning text          | `nsfw_banner_override`        | _empty_ | Raw HTML shown in the warning overlay instead of the built-in translated text. **Not sanitized** — only put trusted content here. |
| Blur instead of solid backdrop | `nsfw_banner_blur_backdrop` | off     | The warning overlay blurs the album behind it instead of showing a solid dark-red panel. |

The warning overlay (when shown) requires a single click anywhere on it to dismiss; the album's contents are blurred/hidden behind it until then. Consent is remembered per album while the visitor moves around the gallery, but not kept: reloading the page or opening a new tab shows the warning again.

Viewers can also show or hide sensitive albums in listings with the `h` key (see [Keyboard Shortcuts](/docs/usage/keyboard/)).

Note that `nsfw_warning`/`nsfw_warning_admin` only gate the *click-through prompt*; turning both off does not unmark the album as sensitive — it's still blurred (if `nsfw_blur` is on) and still excluded from smart albums/search/etc. below, just without the interstitial.

## Excluded from smart albums, search, and more

By default, sensitive content is left out of most aggregate views across the gallery — each area has its own independent toggle, all on by default:

| Area          | Setting                        |
|-------------------|-------------------------------------|
| Smart albums    | `hide_nsfw_in_smart_albums`       |
| Search          | `hide_nsfw_in_search`              |
| RSS feed        | `hide_nsfw_in_rss`                 |
| Timeline        | `hide_nsfw_in_timeline`            |
| Map             | `hide_nsfw_in_map`                 |
| Frame           | `hide_nsfw_in_frame`               |
| Flow            | `hide_nsfw_in_flow` (when off, `flow_blur_nsfw_enabled` blurs them instead) |
| Tag albums      | `hide_nsfw_in_tag_albums`          |
| Tag listing     | `hide_nsfw_in_tag_listing`         |
| Person albums   | `hide_nsfw_in_person_albums`    |
| Landing page    | `hide_nsfw_in_landing_page`        |
| Sitemap         | `hide_nsfw_in_sitemap`             |

See [Smart Albums](/docs/features/smart-albums/#per-user-behavior) for more on how this interacts with smart-album visibility specifically.
