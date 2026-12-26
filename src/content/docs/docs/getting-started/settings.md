---
title: "Settings"
description: "Complete reference for all Lychee database settings and configuration options."
sidebar:
  order: 4
---

All Lychee settings are stored in the database alongside album and photo metadata.  They are accessible to the administrator after logging in by opening the left menu (hamburger icon in the top-left corner), navigating to the _Admin_ page, and clicking the _Settings_ button.

:::tip[Explore!]
Lychee ships with a large number of configuration options — don't be overwhelmed! The defaults work well out of the box, but we encourage you to browse the settings and experiment. You may discover features you didn't know existed.
:::

The settings UI organises options into labelled sections. Throughout this reference, settings are annotated with the following tags:

| Tag | Meaning |
|-----|---------|
| <span class="expert-tag">Expert</span> | Hidden by default. Enable the _Expert mode_ toggle at the top of the Settings page to reveal these options. |
| <span class="se-tag">SE</span> | Requires an active [Lychee Supporter Edition](https://lycheeorg.dev/get-supporter-edition/) license. |
| <span class="pro-tag">Pro</span> | Requires the Lychee Pro tier. |

---

## Basics

General site-wide options.

#### `dark_mode_enabled`
_(boolean; default: `1`)_

Use dark mode for the Lychee UI.

#### `primary_color`
_(colour; default: empty)_

Accent colour of the interface. Pick any colour and Lychee uses the nearest generated palette; leave empty to keep the default accent. Refresh the page to see the change. The other interface colours are set in [Theme Colors](#theme-colors). (v8 only)

#### `use_admin_dashboard`
_(boolean; default: `1`)_

Show an admin dashboard instead of management links in the left menu.

#### `site_owner`
_(string; default: `John Smith`)_

Name of the gallery owner, used in the copyright notice and landing page.

#### `site_title`
_(string; default: `Lychee v8`)_

Browser title for the gallery.

#### `lang`
_(string; default: `en`)_

Language used by the Lychee interface.

#### `home_page_default`
_(enum: `gallery|flow|timeline`; default: `gallery`)_

Which page is shown after landing on the root URL.

#### `sm_card_album_source`
_(enum: `header|cover`; default: `header`)_

Which album photo (header or cover) is used as the Open Graph image when sharing album links on social media.

#### `sm_card_image_url`
_(string; default: empty)_

Fallback URL or photo ID for Open Graph images when no album-specific image is available. When empty, the landing page background is used.

#### `is_embed_enabled`
_(boolean; default: `1`)_

Enable the embed API endpoints and related UI features for embedding Lychee content in external websites. When disabled, all embed endpoints return 404.

#### `sitemap_enable`
_(boolean; default: `0`)_

Serve a sitemap for search engines at `/sitemap.xml`, listing the albums a guest can browse from the gallery root (photos are not listed). Submit that address to Google Search Console or other search engines. The sitemap is not served while login is required or a gallery password is set.

#### `sitemap_root_only`
_(boolean; default: `0`)_

Only list the gallery root and top-level albums in the sitemap; albums inside other albums are left out.

#### `new_photos_notification`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Send notifications when new photos are uploaded.

Requires mail to be configured (see [Mailer options](/docs/getting-started/configuration/#mailer-options)) and Laravel's scheduler to be running via `cron` or a systemd timer, otherwise the weekly notification job never fires.

---

## Lychee SE

Manage your Supporter Edition license.

#### `disable_se_call_for_actions`
_(boolean; default: `0`)_

Hide Lychee SE call-for-action prompts throughout the UI. Note that when a valid SE license is active, these prompts are already hidden automatically — this setting is only useful if you want to suppress them without a license.

#### `enable_se_preview`
_(boolean; default: `0`)_

Enable a visual preview of Lychee SE features without an active license.

#### `license_key`
_(string; default: empty)_

Your personal license key for Lychee SE. Obtain one at [lycheeorg.dev/get-supporter-edition](https://lycheeorg.dev/get-supporter-edition/).

#### `email`
_(string; default: empty)_

Email address you used when requesting your personal license key. This setting is not shown on the Settings page.

---

## Gallery

Controls the visual layout and display behaviour of the gallery.

#### `layout`
_(enum: `square|justified|masonry|grid`; default: `justified`)_

Photo layout inside albums:

- **square** — All thumbnails are cropped to a uniform square and arranged in a regular grid. Clean and predictable, but crops out parts of each photo.
- **justified** — Thumbnails preserve their original aspect ratio. Each row is scaled so that photos are flush with both the left and right edges, giving a neat newspaper-like look.
- **masonry** — Thumbnails preserve their original aspect ratio and are arranged in fixed-width columns, each photo slotting below the shortest column. Rows are not aligned, producing a Pinterest-style layout.
- **grid** — Similar to square but columns have a configurable minimum width (`photo_layout_grid_column_width`). Photos are not cropped; they fill the cell at their natural ratio.

#### `default_album_thumb_aspect_ratio`
_(enum: `1/1|2/3|3/2|4/5|5/4|16/9`; default: `1/1`)_

Default aspect ratio for album thumbnail covers.

#### `sorting_albums_col`
_(enum: `created_at|title|max_taken_at|min_taken_at`; default: `max_taken_at`)_

Column used for the default album sort. See the note on title sorting below.

#### `sorting_albums_order`
_(enum: `ASC|DESC`; default: `ASC`)_

Direction of the default album sort.

#### `sorting_photos_col`
_(enum: `created_at|taken_at|title|is_highlighted|mime_type`; default: `taken_at`)_

Column used for the default photo sort. `mime_type` groups photos by file type (this value was previously named `type`). See the note on title sorting below.

:::note[Title sorting]
Sorting by `title` is done by the database and follows a natural order: a number at the end of a title (`Photo 2`, `Photo 10`, `Photo (3)`) is compared as a number, so `Photo 2` comes before `Photo 10`. The comparison is case-insensitive and stays correct across pages when pagination is used.

The former `title_strict`, `description` and `description_strict` options were removed in Lychee 7.8. Settings and albums that used them were switched to `title`.
:::

#### `sorting_photos_order`
_(enum: `ASC|DESC`; default: `ASC`)_

Direction of the default photo sort.

#### `album_date_scrubber_enabled`
_(boolean; default: `1`)_

Show the date scrubber, a date rail on the right of albums that contain only photos or only sub-albums and are ordered by date. Can be overridden per album. (v8 only)

#### `title_bucket_mode`
_(enum: `date_prefix|alphabetical`; default: `date_prefix`)_ <span class="expert-tag">Expert</span>

How the date scrubber groups the sub-albums of an album sorted by title. `date_prefix` reads a date at the start of each title (e.g. `2020-03 Vacation`); `alphabetical` groups by the first characters of the title. (v8 only)

#### `title_bucket_prefix_length`
_(positive integer; default: `1`)_ <span class="expert-tag">Expert</span>

Number of leading title characters used to group sub-albums when `title_bucket_mode` is `alphabetical`. (v8 only)

#### `photo_title_bucket_mode`
_(enum: `date_prefix|alphabetical`; default: `date_prefix`)_ <span class="expert-tag">Expert</span>

Same as `title_bucket_mode`, but for the photos of an album sorted by title. (v8 only)

#### `photo_title_bucket_prefix_length`
_(positive integer; default: `1`)_ <span class="expert-tag">Expert</span>

Number of leading title characters used to group photos when `photo_title_bucket_mode` is `alphabetical`. (v8 only)

#### `album_decoration`
_(enum: `none|layers|album|photo|all`; default: `layers`)_

Decorations displayed on album covers (sub-album count, photo count, or both).

#### `album_decoration_orientation`
_(enum: `column|column-reverse|row|row-reverse`; default: `row`)_

Alignment of album decorations: horizontal or vertical.

#### `album_subtitle_type`
_(enum: `disabled|description|takedate|creation|oldstyle|num_photos|num_albums|num_photos_albums`; default: `oldstyle`)_

What is shown as the subtitle beneath each album in the albums view.

#### `image_overlay_type`
_(enum: `exif|desc|date|none`; default: `desc`)_

Default content shown in the image overlay at the bottom of the photo view.

#### `highlight_visibility`
_(enum: `anonymous|authenticated|editor`; default: `editor`)_ <span class="pro-tag">Pro</span>

Who sees which photos are highlighted (starred), in every album: `anonymous` = everyone who can open the album; `authenticated` = logged-in users who can open it; `editor` = users who may edit it. Administrators always see highlights, and users allowed to highlight still see the state of the photo they toggle.

#### `display_thumb_album_overlay`
_(enum: `always|hover|never`; default: `always`)_

When to display the title and metadata on album thumbnails.

#### `display_thumb_photo_overlay`
_(enum: `always|hover|never`; default: `hover`)_

When to display the title and metadata on photo thumbnails.

#### `thumb_min_max_order`
_(enum: `older_younger|younger_older`; default: `younger_older`)_

Which date (older or newer) is displayed first on album thumbnails.

#### `header_min_max_order`
_(enum: `older_younger|younger_older`; default: `older_younger`)_

Which date (older or newer) is displayed first in the album header.

#### `use_album_compact_header`
_(boolean; default: `0`)_

Disable the large header image inside album views.

#### `autoplay_enabled`
_(boolean; default: `1`)_

Set the `autoplay` attribute on video elements.

#### `video_loop_enabled`
_(boolean; default: `0`)_

Set the `loop` attribute on video elements, so videos restart from the beginning once they reach the end.

#### `photos_wraparound`
_(boolean; default: `1`)_

Meant to loop back to the first photo after reaching the last one in an album (and vice versa). Currently has no effect: no part of Lychee reads this setting.

#### `slideshow_timeout`
_(positive integer; default: `5`)_

Seconds between photos in slideshow mode.

#### `default_license`
_(license; default: `none`)_

Default Creative Commons license applied to newly uploaded photos.

#### `default_album_protection`
_(enum: `private|public|inherit|public_hidden`; default: `private`)_

Default visibility for newly created albums. `private` = owner only; `public` = publicly visible; `inherit` = inherit from parent; `public_hidden` = public but not listed.

#### `details_links_enabled`
_(boolean; default: `0`)_

Show a module in the photo details panel for easily copying photo URLs.

#### `details_links_public`
_(boolean; default: `0`)_

Allow anonymous users to use the photo URL copy module.

#### `number_albums_per_row_mobile`
_(enum: `1|2|3`; default: `3`)_ <span class="se-tag">SE</span>

Number of album columns on mobile viewports.

#### `album_thumb_min_width`
_(positive integer; default: `175`)_

Minimum width (in pixels) of album thumbnails. Each row gets as many columns as fit, and the columns share the leftover width. Below 640 px, `number_albums_per_row_mobile` applies instead. (v8 only)

#### `album_thumb_gap`
_(integer; default: `16`)_

Gap (in pixels) between album thumbnails from 768 px wide; between 640 and 767 px the gap is halved, below 640 px it is a quarter. `0` lets the thumbnails touch. (v8 only)

#### `album_layout`
_(enum: `grid|list`; default: `grid`)_

Default album view: grid (thumbnail cards) or list (detailed rows). Users can toggle this client-side, but the preference does not persist across reloads.

#### `albums_per_page`
_(positive integer; default: `30`)_

Number of child albums per page in paginated album views.

#### `albums_pagination_ui_mode`
_(enum: `infinite_scroll|load_more_button|page_navigation`; default: `infinite_scroll`)_

How album pagination is presented: auto-load on scroll, a manual "Load More" button, or page number navigation.

#### `photos_per_page`
_(positive integer; default: `100`)_

Number of photos per page in paginated album views.

#### `photos_pagination_ui_mode`
_(enum: `infinite_scroll|load_more_button|page_navigation`; default: `infinite_scroll`)_

How photo pagination is presented: auto-load on scroll, a manual "Load More" button, or page number navigation.

#### `shared_albums_visibility_default`
_(enum: `show|separate|separate_shared_only|hide`; default: `show`)_ <span class="expert-tag">Expert</span>

How albums shared by other users appear in the gallery: inline with owned albums, in separate tabs, in tabs (direct shares only), or hidden.

#### `display_exif_data`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Display EXIF data in the photo details panel. When disabled, EXIF data is not shown anywhere in the UI.

#### `enable_photo_details_always_open`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Keep the photo details drawer open by default when entering the photo view.

#### `photo_layout_gap`
_(positive integer; default: `12`)_ <span class="expert-tag">Expert</span>

Gap between columns (in pixels) in Square, Masonry, and Grid photo layouts.

#### `photo_layout_grid_column_width`
_(positive integer; default: `250`)_ <span class="expert-tag">Expert</span>

Minimum column width (in pixels) in the Grid photo layout.

#### `photo_layout_justified_row_height`
_(positive integer; default: `320`)_ <span class="expert-tag">Expert</span>

Row height (in pixels) in the Justified photo layout.

#### `photo_layout_masonry_column_width`
_(positive integer; default: `300`)_ <span class="expert-tag">Expert</span>

Minimum column width (in pixels) in the Masonry photo layout.

#### `photo_layout_square_column_width`
_(positive integer; default: `200`)_ <span class="expert-tag">Expert</span>

Minimum column width (in pixels) in the Square photo layout.

#### `photo_thumb_info`
_(enum: `title|description`; default: `title`)_ <span class="expert-tag">Expert</span>

Information shown on photo thumbnails. When `description` is selected, the date is also hidden.

#### `photo_thumb_tags_enabled`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Show tags on photo thumbnails in the album view. Has no effect when `photo_thumb_info` is set to `description`.

#### `photo_previous_next_size`
_(enum: `small|large`; default: `small`)_ <span class="expert-tag">Expert</span>

Size of the previous/next navigation buttons in the photo view. These buttons are hidden by default and appear only when the cursor approaches the left or right edge of the screen.

#### `rounded_corners_enabled`
_(boolean; default: `1`)_

Round the corners of photo and album thumbnails. When disabled, thumbnails have square corners. (v8 only)

#### `album_border_enabled`
_(boolean; default: `0`)_

Draw a border around photo and album thumbnails, as older versions did. (v8 only)

#### `slideshow_enabled`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Enable the slideshow functionality.

#### `disable_swipe_effect`
_(boolean; default: `0`)_

Disable the swipe animation in the photo viewer.

#### `desktop_dock_full_transparency_enabled`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Make the top action bar fully transparent on desktop (visible only on hover).

#### `mobile_dock_full_transparency_enabled`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Make the top action bar fully transparent on mobile (visible only on tap). Note: this affects usability on mobile.

#### `albums_infinite_scroll_threshold`
_(positive integer; default: `10`)_ <span class="expert-tag">Expert</span>

Number of viewport heights from the bottom of the page at which to trigger loading the next page of albums when using infinite scroll.

#### `photos_infinite_scroll_threshold`
_(positive integer; default: `10`)_ <span class="expert-tag">Expert</span>

Number of viewport heights from the bottom of the page at which to trigger loading the next page of photos when using infinite scroll.

#### `low_number_of_shoots_per_day`
_(positive integer; default: `10`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Shots-per-day threshold considered "low" for punch-card statistics colouring.

#### `medium_number_of_shoots_per_day`
_(positive integer; default: `50`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Shots-per-day threshold considered "medium" for punch-card statistics colouring.

#### `high_number_of_shoots_per_day`
_(positive integer; default: `100`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Shots-per-day threshold considered "high" for punch-card statistics colouring.

#### `breadcrumb_enabled`
_(boolean; default: `1`)_

Show the album ancestry as breadcrumbs in the album header bar instead of the back button and title. (v8 only)

#### `selection_border_enabled`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Outline selected photo thumbnails with a border. (v8 only)

#### `selection_overlay_enabled`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Tint selected photo thumbnails with a light blue overlay. (v8 only)

#### `photo_share_card_enabled`
_(boolean; default: `1`)_

Show a button in the photo header bar that opens a share card with the photo title, a QR code linking to the photo, the site owner and the photo license. (v8 only)

#### `expert_album_settings`
_(boolean; default: `0`)_

Show the advanced fields of the album settings dialog (header, license, copyright) by default, instead of behind an "expert mode" toggle. (v8 only)

#### `flags_enabled`
_(boolean; default: `1`)_

Master switch for the status flags on album and photo thumbnails (public, hidden, password, sensitive, highlighted, cover, header and smart album icons). When disabled, all flags are hidden regardless of the settings below. (v8 only)

#### Thumbnail flag settings <span class="expert-tag">Expert</span>

Turn individual thumbnail flags on or off. They only apply while `flags_enabled` is on. (v8 only)

| Key | Default | Flag |
|-----|---------|------|
| `photo_flags_enabled` | `1` | All photo flags below (cover, header, highlighted, not validated) |
| `cover_id_flag_enabled` | `1` | Cover badge on the photo used as an album cover |
| `header_id_flag_enabled` | `1` | Header badge on the photo used as an album header |
| `highlighted_flag_enabled` | `1` | Highlighted flag on photo thumbnails |
| `validated_flag_enabled` | `1` | Not-validated flag on photos awaiting moderation |
| `smart_album_flags_enabled` | `1` | Smart album icons (Unsorted, Recent, On this day, ratings, etc.) |
| `album_flags_enabled` | `1` | Public, hidden, password and sensitive flags on regular (non-smart) albums |
| `public_hidden_flag_enabled` | `1` | Orange eye on albums only reachable through a shared link |
| `public_visible_flag_enabled` | `1` | Green eye on publicly visible albums |
| `password_flag_enabled` | `1` | Lock icon on password-protected albums |
| `sensitive_flag_enabled` | `1` | Warning icon on albums marked as sensitive |

#### `photo_ken_burns_on_hover_enabled`
_(boolean; default: `1`)_

Slowly zoom into a photo thumbnail while the cursor hovers it (Ken Burns effect). The zoom stays inside the thumbnail. (v8 only)

#### `photo_ken_burns_on_hover_scale`
_(integer, 0–100; default: `50`)_ <span class="expert-tag">Expert</span>

How far the hover zoom goes: the image is scaled by `1 + value / 100`. (v8 only)

#### `photo_ken_burns_on_hover_duration`
_(integer, 1–60; default: `15`)_ <span class="expert-tag">Expert</span>

Time in seconds the hover zoom takes to reach its full scale. (v8 only)

#### `show_cover_of_locked_albums`
_(boolean; default: `0`)_

Always show the cover of password-protected albums to visitors who have not entered the password yet.

#### `show_selected_cover_on_locked_albums`
_(boolean; default: `0`)_

Show the cover of a password-protected album to visitors who have not entered the password, but only when the cover was chosen manually with _Set as Cover_. Works even when `show_cover_of_locked_albums` is disabled.

#### `photo_viewer_highest_quality_enabled`
_(boolean; default: `0`)_

Show the best available size (usually the original) in the full-screen photo viewer instead of the medium size. Increases bandwidth usage.

#### `insights_public`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Publish [Insights](/docs/se/insights/#public-insights) at `/insights/public`, for visitors and logged-in users. They count only the photos a guest can find: in public albums without a password, with no sensitive album on the way. (v8 only)

#### Date format settings <span class="expert-tag">Expert</span>

The following settings accept [PHP date format strings](https://www.php.net/manual/en/datetime.format.php):

| Key | Default | Used for |
|-----|---------|----------|
| `date_format_album_thumb` | `M Y` | Date shown on album thumbnails |
| `date_format_hero_created_at` | `M j, Y, g:i:s A T` | Album creation date in album details |
| `date_format_hero_min_max` | `F Y` | Date range in the album hero area |
| `date_format_photo_overlay` | `M j, Y, g:i:s A e` | Date in the photo overlay |
| `date_format_photo_thumb` | `M j, Y, g:i:s A e` | Date on photo thumbnails. Currently has no effect |
| `date_format_sidebar_taken_at` | `M j, Y, g:i:s A e` | Capture date in the photo sidebar |
| `date_format_sidebar_uploaded` | `M j, Y, g:i:s A e` | Upload date in the photo sidebar |

---

## Landing Page

Controls the optional landing/welcome page shown before entering the gallery.

#### `landing_page_enable`
_(boolean; default: `0`)_

Enable the landing page. When enabled, visitors see a full-screen welcome page before entering the gallery.

#### `landing_title`
_(string; default: `John Smith`)_

Title displayed on the landing page.

#### `landing_subtitle`
_(string; default: `Cats, Dogs & Humans Photography`)_

Subtitle displayed on the landing page.

#### `landing_background_landscape`
_(string; default: `dist/cat.webp`)_

URL of the background image shown in landscape orientation. Also used as the Open Graph image when sharing the gallery root.

#### `landing_background_landscape_mode`
_(enum: `static|photo_id|random|latest_album_cover|random_from_album`; default: `static`)_

How the landscape background is sourced: a static URL, a specific photo ID, a random public photo, the latest album cover, or a random photo from a specific album.

#### `landing_background_portrait`
_(string; default: `dist/cat.webp`)_

URL of the background image shown in portrait orientation.

#### `landing_background_portrait_mode`
_(enum: `static|photo_id|random|latest_album_cover|random_from_album`; default: `static`)_

How the portrait background is sourced (same options as landscape mode).

#### `gallery_header_enabled`
_(boolean; default: `0`)_

Show a header image on the main gallery view.

#### `gallery_header_logged_in_enabled`
_(boolean; default: `0`)_

Show the gallery header image also when a user is logged in.

#### `gallery_header`
_(string; default: empty)_

URL of the header image for the gallery view.

#### `gallery_header_bar_transparent`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Make the gallery header bar transparent so the header image shows through it.

#### `gallery_header_bar_gradient`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Add a gradient behind the header bar text to improve readability. (v7 only: the v8 interface ignores it.)

#### `site_logo`
_(string; default: empty)_

URL of a logo image for the gallery header bar. When set, replaces the site title text. Listed on the Settings page only when v8 is enabled, but the v7 interface uses it too.

#### `landing_logo`
_(string; default: empty)_

URL of a logo image for the landing page intro. When set, replaces the landing title and subtitle text. Listed on the Settings page only when v8 is enabled, but the v7 interface uses it too.

#### `landing_header_logo`
_(string; default: empty)_

URL of a logo image for the top-left corner of the landing page. When set, replaces the landing title and subtitle in that position. Listed on the Settings page only when v8 is enabled, but the v7 interface uses it too.

#### `landing_layout`
_(enum: `classic|portfolio|meridian|studio`; default: `classic`)_

Layout of the landing page. `classic` is free; `portfolio`, `meridian` and `studio` need Lychee SE. (v8 only)

#### `landing_intro_screen_enabled`
_(boolean; default: `1`)_

Play the animated intro splash screen before the hero, on every layout. Disable to go straight to the hero. (v8 only)

#### `landing_hero_text_position`
_(enum: `top_left|top_right|bottom_left|bottom_right|center`; default: `center`)_ <span class="expert-tag">Expert</span>

Position of the headline, subtitle and call-to-action button on the portfolio layout. (v8 only)

#### `landing_hero_text_color`
_(colour; default: empty)_ <span class="expert-tag">Expert</span>

Colour of the headline and subtitle on the portfolio and studio layouts. Leave empty for white. (v8 only)

#### `landing_hero_text_opacity`
_(integer, 0–100; default: `100`)_ <span class="expert-tag">Expert</span>

Opacity (%) of the headline and subtitle on the portfolio and studio layouts. (v8 only)

#### `landing_animation_preset`
_(enum: `none|classic_fade|zoom_in|parallax_scroll|slide_reveal`; default: `classic_fade`)_ <span class="expert-tag">Expert</span>

Animation of the landing page. `none` and `classic_fade` are free; `zoom_in`, `parallax_scroll` and `slide_reveal` need Lychee SE. (v8 only)

#### `landing_about_enabled`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Show an about section on the portfolio and studio layouts. (v8 only)

#### `landing_about_text`
_(string; default: empty)_ <span class="expert-tag">Expert</span>

HTML content of the about section, rendered as is. **This field is not sanitized — use with care.** (v8 only)

#### `landing_featured_items_enabled`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Show a featured content section on the portfolio layout. Needs Lychee SE to take effect. (v8 only)

#### `landing_featured_items_mode`
_(enum: `automatic|manual`; default: `automatic`)_ <span class="expert-tag">Expert</span>

Content of the featured section: `automatic` shows the most recently published public albums; `manual` shows photos and albums picked by the admin. (v8 only)

#### `landing_featured_items_count`
_(integer, 3–100; default: `24`)_ <span class="expert-tag">Expert</span>

Number of items shown in the featured section in `automatic` mode. (v8 only)

#### `landing_cta_text`
_(string; default: empty)_

Label of the main call-to-action button. Leave empty to use the default label of each layout. (v8 only)

#### `landing_cta_position`
_(enum: `top-left|top|top-right|left|center|right|bottom-left|bottom|bottom-right`; default: `bottom`)_ <span class="expert-tag">Expert</span>

Anchor position of the call-to-action button on the classic, meridian, studio and portfolio layouts, independent of the hero text position. (v8 only)

#### `landing_cta_shift_type`
_(enum: `relative|absolute`; default: `relative`)_ <span class="expert-tag">Expert</span>

Whether the call-to-action shift below is proportional to the viewport size (`relative`) or in pixels (`absolute`). (v8 only)

#### `landing_cta_shift_x` / `landing_cta_shift_x_direction`
_(integer / enum: `left|right`; defaults: `0` / `right`)_ <span class="expert-tag">Expert</span>

Horizontal offset and direction of the call-to-action button from its anchor position. (v8 only)

#### `landing_cta_shift_y` / `landing_cta_shift_y_direction`
_(integer / enum: `up|down`; defaults: `30` / `up`)_ <span class="expert-tag">Expert</span>

Vertical offset and direction of the call-to-action button from its anchor position. (v8 only)

#### Meridian layout rails <span class="expert-tag">Expert</span>

Positions (in %) of the "explore" and "contact" rails of the meridian layout. (v8 only)

| Key | Default | Description |
|-----|---------|-------------|
| `landing_meridian_explore_offset` | `42` | Height of the "explore" label on its rail: `0` = top, `100` = bottom |
| `landing_meridian_contact_offset` | `70` | Height of the "contact" label on its rail: `0` = top, `100` = bottom |
| `landing_meridian_explore_line_position` | `33` | Distance of the "explore" rail from the left edge: `0` = left, `100` = right. Ignored (the rail is centred) when the contact rail is off |
| `landing_meridian_contact_line_position` | `67` | Distance of the "contact" rail from the left edge: `0` = left, `100` = right |

#### `landing_login_position`
_(enum: `side|center`; default: `side`)_ <span class="expert-tag">Expert</span>

Position of the login panel on the studio layout. `side` pins it to the reading-direction edge on wide screens; on narrow screens it is always centred below the hero. (v8 only)

#### `landing_backdrop_opacity`
_(integer, 0–100; default: `0`)_

Opacity (%) of a black overlay placed over the background image, on every layout. `0` disables it. (v8 only)

---

## Footer

Controls the content of the page footer.

#### `footer_show_copyright`
_(boolean; default: `1`)_

Display a copyright message in the footer.

#### `site_copyright_begin`
_(positive integer; default: `2019`)_

Starting year of the copyright range.

#### `site_copyright_end`
_(positive integer; default: `2019`)_

Ending year of the copyright range.

#### `copyright_text`
_(string; default: empty)_

Custom copyright text. When set, replaces the default "© [year range] [owner]" notice.

#### `footer_additional_text`
_(string; default: empty)_ <span class="expert-tag">Expert</span>

Additional HTML text appended below the copyright notice. **This field is not sanitized — use with care.**

#### `footer_show_social_media`
_(boolean; default: `0`)_

Show social media icon links in the footer.

#### Social media URLs

| Key | Default | Documentation |
|-----|---------|---------------|
| `sm_facebook_url` | `https://www.facebook.com/JohnSmith` | Facebook profile URL |
| `sm_flickr_url` | `https://www.flickr.com/JohnSmith` | Flickr profile URL |
| `sm_instagram_url` | `https://instagram.com/JohnSmith` | Instagram profile URL |
| `sm_twitter_url` | `https://www.twitter.com/JohnSmith` | X (formerly Twitter) profile URL |
| `sm_youtube_url` | `https://www.youtube.com/JohnSmith` | YouTube profile URL |
| `sm_pinterest_url` | empty | Pinterest profile URL (v8 only) |
| `sm_deviantart_url` | empty | DeviantArt profile URL (v8 only) |
| `sm_tumblr_url` | empty | Tumblr profile URL (v8 only) |
| `sm_500px_url` | empty | 500px profile URL (v8 only) |
| `sm_pixelfeed_url` | empty | Pixelfed profile URL (v8 only) |
| `sm_discord_url` | empty | Discord server URL (v8 only) |
| `sm_reddit_url` | empty | Reddit profile URL (v8 only) |

Set any URL to an empty string to hide the corresponding icon.

---

## Smart & Featured Albums

Configure smart albums and featured (pinned) albums.

#### `enable_unsorted`
_(boolean; default: `1`)_

Enable the _Unsorted_ smart album. Disabling this makes photos without an album invisible.

#### `enable_highlighted`
_(boolean; default: `1`)_

Enable the _Starred_ smart album.

#### `enable_recent`
_(boolean; default: `1`)_

Enable the _Recent uploads_ smart album.

#### `enable_on_this_day`
_(boolean; default: `1`)_

Enable the _On This Day_ smart album.

#### `enable_untagged`
_(boolean; default: `1`)_

Enable the _Untagged_ smart album (photos with no tags).

#### `recent_age`
_(positive integer; default: `1`)_

Maximum age (in days) of photos shown in the _Recent_ smart album.

#### `enable_smart_album_per_owner`
_(boolean; default: `0`)_

When enabled, smart albums show only photos owned by the logged-in user.

#### `SA_override_visibility`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Smart album visibility overrides individual photo visibility, making matching photos publicly accessible regardless of their album settings.

#### `TA_override_visibility`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Tag album visibility overrides individual photo visibility.

#### `TA_albums_listing_enabled`
_(boolean; default: `1`)_

In a Tag Album, also list the regular albums carrying its tag(s), in addition to the matching photos.

#### `TA_separate_category`
_(boolean; default: `0`)_

List Tag Albums in their own category in the gallery instead of among the Smart Albums.

#### `PA_override_visibility`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Person album visibility overrides individual photo visibility.

#### `PA_override_searchability`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Show photos of persons marked as not searchable in Person Albums too. When disabled, non-searchable persons do not contribute photos to Person Albums. Person Albums come with [facial recognition](/docs/features/facial-recognition/), a v8 feature.

#### `PA_albums_listing_enabled`
_(boolean; default: `1`)_

In a Person Album, also list the regular albums that contain a photo of the person, in addition to the matching photos.

#### `PA_separate_category`
_(boolean; default: `0`)_

List Person Albums in their own category in the gallery instead of among the Smart Albums.

#### `SA_random_thumbs`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Use random thumbnails for smart albums instead of starred/sorting order.

#### `sorting_pinned_albums_col`
_(enum: `created_at|title|max_taken_at|min_taken_at`; default: `created_at`)_

Column used for sorting featured (pinned) albums. See the [note on title sorting](#sorting_photos_col).

#### `sorting_pinned_albums_order`
_(enum: `ASC|DESC`; default: `DESC`)_

Sort direction for featured albums.

#### `deduplicate_pinned_albums`
_(boolean; default: `0`)_

Show featured albums only once on the main gallery page (deduplicated).

#### `photos_pagination_limit`
_(positive integer; default: `500`)_

Maximum number of photos per page in smart albums.

#### Star rating smart albums

| Key | Default | Description |
|-----|---------|-------------|
| `enable_unrated` | `0` | Smart album for photos with no rating |
| `enable_1_star` | `0` | Smart album for photos rated 1.0–1.9 stars |
| `enable_2_stars` | `0` | Smart album for photos rated 2.0–2.9 stars |
| `enable_3_stars` | `0` | Smart album for photos rated 3.0+ stars |
| `enable_4_stars` | `1` | Smart album for photos rated 4.0+ stars |
| `enable_5_stars` | `1` | Smart album for photos with a perfect 5.0 rating |

#### `enable_best_pictures`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Enable the _Best Pictures_ smart album (top-rated photos).

#### `best_pictures_count`
_(positive integer; default: `100`)_ <span class="se-tag">SE</span>

Number of top-rated photos in the _Best Pictures_ album. Photos tied at the cut-off are all included.

#### `enable_my_rated_pictures`
_(boolean; default: `1`)_

Enable the _My Rated Pictures_ smart album (all photos rated by the current user).

#### `enable_my_best_pictures`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Enable the _My Best Pictures_ smart album (top-rated photos by the current user).

#### `my_best_pictures_count`
_(positive integer; default: `50`)_ <span class="se-tag">SE</span>

Number of top-rated photos in the _My Best Pictures_ album.

---

## Image Processing

Controls how photos are processed during upload or import.

#### `thumb_2x`
_(boolean; default: `1`)_

Generate HiDPI (2×) square thumbnails.

#### `small_max_height`
_(integer; default: `360`)_

Maximum height (px) of small thumbnails used in the album view.

#### `small_max_width`
_(integer; default: `0`)_

Maximum width (px) of small thumbnails. `0` means unconstrained (height only).

#### `small_2x`
_(boolean; default: `1`)_

Generate HiDPI (2×) small thumbnails.

#### `medium_max_height`
_(integer; default: `1080`)_

Maximum height (px) of medium images used in the photo view.

#### `medium_max_width`
_(integer; default: `1920`)_

Maximum width (px) of medium images.

#### `medium_2x`
_(boolean; default: `1`)_

Generate HiDPI (2×) medium images.

#### `low_quality_image_placeholder`
_(boolean; default: `1`)_

Generate low-quality image placeholders (LQIP) for progressive loading.

#### `keep_original_untouched`
_(boolean; default: `1`)_

Keep the original file unchanged. When auto-rotation is applied, the original is preserved separately. This only concerns auto-rotation: on v8, when `auto_resize_original_enabled` is on, originals larger than its limits are rewritten anyway.

#### `auto_fix_orientation`
_(boolean; default: `1`)_

Automatically rotate images based on EXIF orientation data. **Note:** enabling this overwrites and recompresses original files (unless `keep_original_untouched` is also enabled).

#### `compression_quality`
_(integer, 0–100; default: `90`)_

Quality of the generated size variants (thumbnails and intermediate images). `1`–`100` sets the lossy quality; `0` means lossless for WebP, and maximum quality for formats without a lossless mode such as JPEG.

#### `size_variant_format`
_(enum: `original|jpeg|webp|jxl`; default: `original`)_ <span class="expert-tag">Expert</span>

File format of the generated size variants. With `original`, square thumbnails are JPEG and the small and medium sizes keep the format of the uploaded file; with `jpeg`, `webp` or `jxl` (JPEG XL), every generated size uses that format. Only applies to newly generated size variants. JPEG XL is not displayed by all browsers and needs Imagick with JPEG XL support (see the Diagnostics page).

#### `editor_enabled`
_(boolean; default: `1`)_

Allow manual rotation of images via the UI editor.

#### `enable_colour_extractions`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Extract the 5 most dominant colours from each uploaded image (used for colour-based search).

#### `colour_extraction_driver`
_(enum: `league|farzai`; default: `farzai`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Algorithm used for colour extraction. `league` uses full sampling with CIEDE2000 colour distance (more accurate, slower). `farzai` uses spot sampling and k-means distance (faster).

#### `upload_chunk_size`
_(file size; default: `0 B`)_ <span class="expert-tag">Expert</span>

Size of upload chunks, as a number followed by `B`, `KB`, `MB`, `GB` or `TB` (e.g. `10MB`). `0 B` = auto-detect.

#### `upload_processing_limit`
_(integer; default: `4`)_ <span class="expert-tag">Expert</span>

Maximum number of images processed in parallel during upload.

#### `raw_download_enabled`
_(boolean; default: `0`)_

Allow users with download permissions to download the original RAW/HEIC/PSD file preserved during upload.

#### `download_archive_chunked`
_(boolean; default: `0`)_

Split large album downloads into multiple smaller ZIP files.

#### `download_archive_chunk_size`
_(positive integer; default: `300`)_

Maximum number of photos per ZIP chunk when chunked downloads are enabled.

#### `download_archive_drop_extension_enabled`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Drop file extensions from titles inside ZIP archives, preventing double extensions like `image.jpg.jpg`.

#### `skip_duplicates`
_(boolean; default: `0`)_

Skip photos that already exist in the gallery during import (duplicate detection by checksum).

#### `skip_duplicates_not_owned`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Reject an upload when it duplicates a photo owned by another user. When disabled, the uploader takes control of such duplicates.

#### `extract_zip_on_upload`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Automatically extract ZIP files on upload and import their contents. The ZIP is deleted after successful extraction.

#### Zip bomb protection <span class="expert-tag">Expert</span>

Limits applied to uploaded ZIP archives when `extract_zip_on_upload` is on. An archive exceeding any of them is rejected. Sizes are a number followed by `B`, `KB`, `MB`, `GB` or `TB`.

| Key | Default | Description |
|-----|---------|-------------|
| `zip_bomb_max_total_size` | `10GB` | Maximum combined uncompressed size of the archive (declared or actual) |
| `zip_bomb_max_file_size` | `5GB` | Maximum uncompressed size of any single file in the archive |
| `zip_bomb_max_entries` | `10000` | Maximum number of entries in the archive |
| `zip_bomb_max_ratio` | `200` | Maximum overall compression ratio (uncompressed / compressed) |
| `zip_bomb_delete_rejected_file` | `1` | Delete a rejected archive right away. Disable to keep it on disk for inspection |

#### `close_upload_on_success`
_(boolean; default: `0`)_

Auto-close the upload panel when all uploads complete without errors. The panel stays open if any upload fails.

#### `folder_upload_enabled`
_(boolean; default: `1`)_

Enable folder drag-and-drop: dragging a folder onto the Albums page creates an album from the folder and uploads its contents. Sub-folders become sub-albums recursively.

#### `folder_upload_max_depth`
_(integer; default: `5`)_ <span class="expert-tag">Expert</span>

Maximum sub-folder recursion depth for folder uploads. `0` = unlimited; `1` = top-level folder only.

#### `embed_metadata_in_files_enabled`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Write the title, description, tags and owner rating of a photo into its original file (and RAW file, if any) whenever they change. **This changes the file's contents and checksum:** re-importing an untouched copy of the source file will no longer be recognised as a duplicate. Local storage only; photos stored on S3 or other non-local disks are skipped.

#### `embed_metadata_update_checksum_enabled`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Update the stored checksum after metadata is embedded, keeping the duplicate finder consistent. When disabled, the stored checksum stays the fingerprint of the file as first uploaded. Only has an effect when `embed_metadata_in_files_enabled` is on.

#### `auto_resize_original_enabled`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Resize the original of every new photo that exceeds the limits below. **The full-size file is not kept and cannot be restored**, even when `keep_original_untouched` is on. Videos, PDFs, RAW files, GIFs, 360° photos and photos imported as symbolic links are never resized. With the GD library, EXIF data is kept only when exiftool is available. (v8 only)

#### `auto_resize_original_max_long_edge`
_(integer; default: `3840`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Maximum length (px) of the longest side of the original. `0` = no limit on this side; when both limits are `0`, nothing is resized. (v8 only)

#### `auto_resize_original_max_short_edge`
_(integer; default: `2160`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Maximum length (px) of the shortest side of the original. `0` = no limit on this side. (v8 only)

#### `auto_resize_original_update_checksum`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Make the stored checksum follow the resized file. The checksum of the uploaded file is always kept, so uploading the full-size file again is still detected as a duplicate. (v8 only)

#### `auto_resize_original_existing_enabled`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Allow resizing photos already in the library: adds a task to the Maintenance page and enables `php artisan lychee:resize-originals`. Turning this on changes no file by itself. (v8 only)

#### `lightroom_enabled`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Show the [Lightroom develop settings](/docs/se/display/#lightroom-edits) read from photo files and let them be exported as presets. They are always stored at import: turning this off only hides them. (v8 only)

#### `lightroom_visibility`
_(enum: `guest|authenticated|owner|admin`; default: `owner`)_ <span class="se-tag">SE</span>

Who sees Lightroom edits: `guest` = everyone who can open the album; `authenticated` = logged-in users who can open it; `owner` = the album owner (in smart albums and Unsorted, the photo owner); `admin` = administrators only. Administrators always see them. (v8 only)

#### `lightroom_preset_export`
_(enum: `none|guest|authenticated|owner|admin`; default: `owner`)_ <span class="se-tag">SE</span>

Who can export a Lightroom edit as a preset, among the users who can see it: `none` = nobody, administrators included; `guest` = everyone who can open the album; `authenticated` = logged-in users; `owner` = the album owner (in smart albums and Unsorted, the photo owner); `admin` = administrators only. (v8 only)

#### `xmp_import_rating`
_(boolean; default: `1`)_

At import, a rating of 1 to 5 stars in the file becomes the owner's star rating, and a Lightroom reject rejects the photo in its album. Existing ratings and cull statuses are kept.

#### `xmp_import_colour_label`
_(boolean; default: `1`)_

At import into an album, the colour label of the file (red, yellow, green, blue or purple, in English or in another Lightroom language) becomes the photo's colour label in that album. Existing labels are kept.

#### `xmp_backfill_rating`
_(boolean; default: `0`)_

When the **XMP data** task of the [Maintenance page](/docs/administration/dashboard/) checks older photos, also apply their rating: 1 to 5 stars become the owner's star rating, and a Lightroom reject rejects the photo in every album it is in. Existing ratings and cull statuses are kept. (v8 only)

#### `photo_versioning_enabled`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Keep [versions](/docs/se/photo-versions/) of re-uploaded photos: a file uploaded into an album holding one photo of the same name replaces its image, and the previous one is kept as an older version. Only the owner of the photo or an administrator, with a trusted upload, creates versions.

#### `c2pa_enabled`
_(boolean; default: `1`)_

Check the [Content Credentials](/docs/features/content-credentials/) (C2PA) of uploaded files, and show the result. Needs `c2patool` on the server. Uploads are never refused.

#### `c2pa_visibility`
_(enum: `guest|authenticated|owner|admin`; default: `owner`)_

Who sees Content Credentials: `guest` = everyone who can open the album; `authenticated` = logged-in users who can open it; `owner` = the album owner (in smart albums and Unsorted, the photo owner); `admin` = administrators only. Administrators always see them. (v8 only)

#### `c2pa_trust_refresh_enabled`
_(boolean; default: `1`)_

Download the official C2PA trust lists from GitHub once a week. When disabled, the last lists downloaded stay in use, or those shipped with Lychee.

#### `video_thumbnail_frame_mode`
_(enum: `first|middle|custom`; default: `middle`)_ <span class="expert-tag">Expert</span>

Frame used for video thumbnails: `first` = the very first frame (can be black); `middle` = the frame halfway through the video, falling back to the first one when the duration is unknown; `custom` = the time set in `video_thumbnail_frame_seconds`.

#### `video_thumbnail_frame_seconds`
_(integer, 0–3600; default: `1`)_ <span class="expert-tag">Expert</span>

Time (in seconds) of the frame used for video thumbnails when `video_thumbnail_frame_mode` is `custom`.

#### `pdf_mediabox_max_matches`
_(positive integer; default: `25`)_ <span class="expert-tag">Expert</span>

PDFs declaring more `/MediaBox` entries than this in their first megabyte are rejected before thumbnail generation, to limit Ghostscript work on malicious uploads. Raise it if a legitimate large multi-page document is rejected.

#### `gd_max_megapixels`
_(positive integer; default: `300`)_ <span class="expert-tag">Expert</span>

Images larger than this many megapixels (width × height) are refused before the GD library decodes them, as a protection against decompression bombs. GD needs about 4 bytes per pixel, so 300 megapixels take about 1.2 GB of memory.

#### `exiftool_path`
_(string; default: empty)_ <span class="expert-tag">Expert</span>

Path to the `exiftool` binary. Leave empty to use the system default.

#### `c2patool_path`
_(string; default: empty)_ <span class="expert-tag">Expert</span>

Path to the `c2patool` binary. Leave empty to find it through the `PATH` of the server.

#### `ffmpeg_path`
_(string; default: `/usr/bin/ffmpeg`)_ <span class="expert-tag">Expert</span>

Path to the `ffmpeg` binary.

#### `ffprobe_path`
_(string; default: `/usr/bin/ffprobe`)_ <span class="expert-tag">Expert</span>

Path to the `ffprobe` binary.

#### `has_exiftool`
_(enum: `0|1|2`; default: `1`)_ <span class="expert-tag">Expert</span>

Whether exiftool processing is available (`0` = no, `1` = yes, `2` = available but disabled).

#### `has_c2patool`
_(enum: `0|1|2`; default: `2`)_ <span class="expert-tag">Expert</span>

Whether `c2patool` is available (`0` = no, `1` = yes, `2` = not tested yet). Set it back to `2` after installing the tool.

#### `has_ffmpeg`
_(enum: `0|1|2`; default: `1`)_ <span class="expert-tag">Expert</span>

Whether ffmpeg processing is available.

#### `imagick`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Use ImageMagick for image processing when available. Falls back to GD if disabled or unavailable.

#### `local_takestamp_video_formats`
_(string; default: `.avi|.mov`)_

Pipe-separated list of video formats for which the local file modification time is used as the taken-at timestamp (instead of metadata).

#### `lossless_optimization`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Apply additional lossless compression to images after thumbnail generation.

#### `prefer_available_xmp_metadata`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Use XMP sidecar files for metadata instead of embedded EXIF when both are present.

#### `raw_formats`
_(string; default: `.tex`)_

Pipe-separated list of additional file extensions treated as raw/passthrough files (uploaded but not processed).

#### `use_last_modified_date_when_no_exif_date`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Use the file's last-modified time as the taken-at date when EXIF data contains no creation date.

---

## Permissions

Controls public access and download rights.

#### `login_required`
_(boolean; default: `0`)_

Require users to log in to access any part of the gallery.

#### `login_required_root_only`
_(boolean; default: `1`)_

Require login only at the root gallery page. Users with a direct link to an album can still access it without logging in.

#### `grants_download`
_(boolean; default: `0`)_

Allow downloading by default (applies to cases not covered by per-album settings, such as photos in private albums shared with individual users).

#### `grants_full_photo_access`
_(boolean; default: `1`)_

Allow access to full-resolution photos by default (applies to the same cases as `grants_download`).

#### `download_follows_full_photo_access`
_(boolean; default: `0`)_

Limit downloads to what the photo view shows. When enabled, people without access to the full-resolution photos download at most the HiDPI medium size (or the medium size): originals, RAW files and the videos of live photos are replaced by it. Videos, and photos without a medium size, are downloaded as shown. When disabled, anyone allowed to download gets the originals.

#### `share_button_visible`
_(boolean; default: `0`)_

Show a social-sharing button in the gallery header.

#### `unlock_password_photos_with_url_param`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Allow the album password to be passed as a URL query parameter to auto-unlock password-protected albums.

#### `disable_thumb_download`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Prevent downloading of square (200×200) thumbnails.

#### `disable_thumb2x_download`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Prevent downloading of HiDPI (400×400) square thumbnails.

#### `disable_small_download`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Prevent downloading of small thumbnails.

#### `disable_small2x_download`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Prevent downloading of HiDPI small thumbnails.

#### `disable_medium_download`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Prevent downloading of medium images.

#### `disable_medium2x_download`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Prevent downloading of HiDPI medium images.

#### `gallery_password`
_(password; default: empty)_

Password visitors must enter before seeing anything in the gallery. Logged-in users are never asked. Photo files themselves are only protected when [secure image links](#secure_image_link_enabled) are enabled. For privacy, a gallery password also disables the RSS feed, album embeds and the sitemap.

#### `gallery_password_cookie_lifetime`
_(integer, 0–3650; default: `30`)_ <span class="expert-tag">Expert</span>

Number of days a visitor stays unlocked after entering the gallery password. `0` keeps the gallery unlocked until the browser is closed.

---

## Theme Colors

Customise the secondary, semantic and neutral colours of the interface. Each picked colour generates a full palette, the same way the [accent colour](#primary_color) does. Leave a colour empty to keep the default, and refresh the page to see changes. These settings only have an effect on Lychee v8.

#### `enable_design_system`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Show the design system preview in the admin panel. This is mostly a development feature. (v8 only)

#### Theme colour settings

| Key | Default | Colour |
|-----|---------|--------|
| `secondary_color` | empty | Secondary colour |
| `success_color` | empty | Colour of success messages and states |
| `warning_color` | empty | Colour of warnings |
| `error_color` | empty | Colour of errors |
| `info_color` | empty | Colour of informational messages |
| `neutral_color` | empty | Neutral (grey) tones. Pick a near-grey colour: a saturated one tints every grey in the interface |

---

## Import

Settings for importing photos from a folder on the server (_Import from Server_ and the `lychee:sync` command) and from a URL.

#### `import_root_folder_as_album`
_(boolean; default: `1`)_

Import the selected folder as an album. When disabled, the content of the folder goes straight into the target album (or _Unsorted_ at the gallery root) and its sub-folders become albums directly under the target.

#### `import_scope_to_owner`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Only reuse and delete the importer's own albums and photos: an import never merges into, nor deletes, albums and photos owned by another user.

#### `sync_users_server_paths`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

When `lychee:sync` runs without a path, sync the import folder of every user restricted to a server import path, one after the other, as that user, into the gallery root.

#### `delete_imported`
_(boolean; default: `0`)_

Delete original files from the server after _Import from Server_.

#### `import_via_symlink`
_(boolean; default: `0`)_

Create symbolic links instead of copying files during _Import from Server_.

#### `skip_duplicates_early`
_(boolean; default: `1`)_

Skip duplicates early during `sync` imports by checking photo titles in the target album (faster than checksum-based detection).

#### `sync_delete_missing_photos`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Delete photos from Lychee that are no longer present in the synced directory. Only active when `sync_dry_run` is disabled.

#### `sync_delete_missing_albums`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Delete albums from Lychee that are no longer present in the synced directory. Only active when `sync_dry_run` is disabled.

#### `sync_dry_run`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Run the destructive parts of the `sync` command in dry-run mode. **Disable with care** — this allows the sync command to delete albums and photos from your instance.

#### Import via URL security settings <span class="expert-tag">Expert</span>

These settings guard against Server-Side Request Forgery (SSRF) when using the _Import via URL_ feature. All default to enabled (`1`) and should only be disabled for specific, trusted environments:

| Key | Default | Description |
|-----|---------|-------------|
| `import_via_url_forbidden_localhost` | `1` | Block requests to localhost |
| `import_via_url_forbidden_local_ip` | `1` | Block requests to private/internal IP ranges |
| `import_via_url_require_https` | `1` | Require HTTPS for import URLs |
| `import_via_url_forbidden_ports` | `1` | Restrict to ports 80 and 443 only |
| `import_via_url_block_redirect` | `1` | Do not follow HTTP redirects |

#### `import_via_url_max_size`
_(file size; default: `1GB`)_ <span class="expert-tag">Expert</span>

Maximum size of a file imported via URL, as a number followed by `B`, `KB`, `MB`, `GB` or `TB`. The download is aborted as soon as it exceeds this size.

---

## Search

#### `search_public`
_(boolean; default: `0`)_

Allow anonymous users to use the search bar.

#### `search_minimum_length_required`
_(positive integer; default: `4`)_

Minimum number of characters required before a search query is triggered.

#### `search_result_limit`
_(positive integer; default: `300`)_

Maximum number of photo results returned by a search. On v8 the search returns all results at once, capped at this number; on v7 it is the number of results per page. Called `search_pagination_limit` before Lychee 7.9.

#### `search_photos_layout`
_(enum: `square|justified|masonry|grid`; default: `square`)_

Photo layout used on the search results page.

#### `search_colour_distance`
_(integer; default: `30`)_ <span class="expert-tag">Expert</span>

Maximum Manhattan RGB distance for palette colour matching: `|R−R₀| + |G−G₀| + |B−B₀| ≤ this value`.

---

## Timeline

Controls the timeline view that shows photos and albums grouped by date.

#### `timeline_page_enabled`
_(boolean; default: `1`)_

Enable the Timeline page.

#### `timeline_photos_layout`
_(enum: `square|justified|masonry|grid`; default: `square`)_

Photo layout on the Timeline page.

#### `timeline_photos_order`
_(enum: `taken_at|created_at`; default: `taken_at`)_

Whether photos on the Timeline are ordered by capture date or upload date.

#### `timeline_photos_pagination_limit`
_(positive integer; default: `200`)_

Number of photos per page on the Timeline.

#### `timeline_left_border_enabled`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Show the vertical left-border line on timelines.

#### `timeline_albums_enabled`
_(boolean; default: `1`)_

Globally enable album timelines within each album. Can also be toggled per album.

#### `timeline_albums_public`
_(boolean; default: `0`)_

Show the album timeline to anonymous users.

#### `timeline_albums_granularity`
_(enum: `year|month|day`; default: `year`)_ <span class="se-tag">SE</span>

Grouping granularity for the album timeline.

#### `timeline_albums_root_enabled`
_(boolean; default: `1`)_

Enable the timeline view for albums at the root level.

#### `timeline_photos_enabled`
_(boolean; default: `1`)_

Globally enable photo timelines within each album. Can also be toggled per album.

#### `timeline_photos_public`
_(boolean; default: `0`)_

Allow anonymous users to access the photo timeline.

#### `timeline_photos_granularity`
_(enum: `year|month|day|hour`; default: `day`)_ <span class="se-tag">SE</span>

Grouping granularity for the photo timeline.

#### Timeline date format settings <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Accepts [PHP date format strings](https://www.php.net/manual/en/datetime.format.php):

| Key | Default | Used for |
|-----|---------|----------|
| `timeline_album_date_format_year` | `Y` | Year-level album grouping header |
| `timeline_album_date_format_month` | `M Y` | Month-level album grouping header |
| `timeline_album_date_format_day` | `j M Y` | Day-level album grouping header |
| `timeline_photo_date_format_year` | `Y` | Year-level photo grouping header |
| `timeline_photo_date_format_month` | `M Y` | Month-level photo grouping header |
| `timeline_photo_date_format_day` | `j M Y` | Day-level photo grouping header |
| `timeline_photo_date_format_hour` | `H:00` | Hour-level photo grouping header |
| `timeline_quick_access_date_format_year` | `Y` | Year quick-access label on the Timeline page |
| `timeline_quick_access_date_format_month` | `M` | Month quick-access label |
| `timeline_quick_access_date_format_day` | `j M` | Day quick-access label |
| `timeline_quick_access_date_format_hour` | `h M, g:i` | Hour quick-access label |

#### `timeline_photo_date_format_hour_multi_day`
_(string; default: `j M Y H:00`)_ <span class="se-tag">SE</span>

[PHP date format](https://www.php.net/manual/en/datetime.format.php) of hour-level photo groups when the photos shown span several days; within a single day, `timeline_photo_date_format_hour` is used. (v8 only)

#### Date scrubber label formats

[PHP date formats](https://www.php.net/manual/en/datetime.format.php) of the labels on the date scrubber, the date rail shown on the right of the Timeline page and of albums. The rail is 64 px wide, so longer labels are cut. (v8 only)

#### `date_scrubber_format_year`
_(string; default: `Y`)_ <span class="se-tag">SE</span>

Date scrubber label at year granularity. (v8 only)

#### `date_scrubber_format_month`
_(string; default: `M`)_ <span class="se-tag">SE</span>

Date scrubber label at month granularity. (v8 only)

#### `date_scrubber_format_day`
_(string; default: `d/m`)_

Date scrubber label at day granularity. (v8 only)

#### `date_scrubber_format_hour`
_(string; default: `H:00`)_ <span class="se-tag">SE</span>

Date scrubber label at hour granularity. (v8 only)

#### `timeline_lens_height`
_(integer, 100–400; default: `230`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Height (px) of the magnifying lens shown when hovering the date scrubber. (v8 only)

#### `timeline_lens_falloff`
_(integer, 5–50; default: `17`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Steepness of the lens magnification curve, divided by 10 (so `17` = 1.7). Higher values give a sharper transition between magnified and normal-size dates. (v8 only)

#### `timeline_lens_magnification`
_(integer, 20–150; default: `55`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

How much dates are enlarged at the centre of the lens, divided by 10 (so `55` = ×5.5). (v8 only)

---

## Frame

Configure the photo-frame / slideshow mode accessible via `/frame`.

#### `mod_frame_enabled`
_(boolean; default: `1`)_

Enable the Frame mode. The button is only visible when the access condition is satisfied.

#### `random_album_id`
_(string; default: `highlighted`)_

Album ID used as the source for the Frame. Leave empty to use all searchable photos.

#### `mod_frame_refresh`
_(integer; default: `30`)_

Seconds between photo changes in Frame mode.

#### `mod_frame_include_subalbums`
_(boolean; default: `0`)_

Frames opened from an album (and the default album set in `random_album_id`) pick photos from the album and all its sub-albums. The photo information can then show the album of each photo.

#### Frame overlay settings

Optional overlays shown on top of the Frame: a clock and information about the current photo. Each setting can be overridden on a single device by adding the parameter shown to the Frame URL, e.g. `/frame?clock_time_enabled=1&clock_position=top_right`. (v8 only)

| Key | Default | Description | URL parameter |
|-----|---------|-------------|---------------|
| `mod_frame_clock_time_enabled` | `0` | Show the current time | `clock_time_enabled` |
| `mod_frame_clock_time_format` | `24h` | Time format: `24h` or `12h` | `clock_time_format` |
| `mod_frame_clock_date_enabled` | `0` | Show the current date | `clock_date_enabled` |
| `mod_frame_clock_position` | `bottom_right` | Position of the time and date: `top_left`, `top_right`, `bottom_left`, `bottom_right` or `center` | `clock_position` |
| `mod_frame_clock_background_color` | `#000000` | Background colour of the time and date | `clock_background_color` |
| `mod_frame_clock_background_opacity` | `50` | Background opacity (%) of the time and date | `clock_background_opacity` |
| `mod_frame_clock_opacity` | `100` | Opacity (%) of the time and date | `clock_opacity` |
| `mod_frame_info_title_enabled` | `0` | Show the photo title | `info_title_enabled` |
| `mod_frame_info_albums_enabled` | `0` | Show the albums of the photo | `info_albums_enabled` |
| `mod_frame_info_exif_enabled` | `0` | Show the EXIF data of the photo | `info_exif_enabled` |
| `mod_frame_info_exif_exposure_enabled` | `1` | EXIF: focal length, aperture, shutter speed and ISO | `info_exif_exposure_enabled` |
| `mod_frame_info_exif_camera_enabled` | `1` | EXIF: camera and lens | `info_exif_camera_enabled` |
| `mod_frame_info_exif_taken_at_enabled` | `1` | EXIF: date taken | `info_exif_taken_at_enabled` |
| `mod_frame_info_position` | `bottom_left` | Position of the photo information: `top_left`, `top_right`, `bottom_left` or `bottom_right` | `info_position` |
| `mod_frame_info_background_color` | `#000000` | Background colour of the photo information | `info_background_color` |
| `mod_frame_info_background_opacity` | `50` | Background opacity (%) of the photo information | `info_background_opacity` |
| `mod_frame_info_opacity` | `100` | Opacity (%) of the photo information | `info_opacity` |

Colours passed in the URL are written without `#` (e.g. `clock_background_color=1e293b`).

---

## Map / GPS

Controls map and GPS coordinate features.

#### `map_display`
_(boolean; default: `0`)_

Enable map views when photos have GPS coordinates.

#### `map_display_public`
_(boolean; default: `0`)_

Allow anonymous users to access map views.

#### `map_display_direction`
_(boolean; default: `1`)_

Meant to show the camera direction on the map when GPS direction data is available. Currently has no effect: no part of Lychee reads this setting.

#### `map_include_subalbums`
_(boolean; default: `0`)_

Include photos from sub-albums on the map view.

#### `map_provider`
_(map_provider; default: `OpenStreetMap.org`)_

Map tile provider. All providers use OpenStreetMap data. Options include `Wikimedia`, `OpenStreetMap.org`, `OpenStreetMap.de`, `OpenStreetMap.fr`, and `RRZE`.

#### `location_decoding`
_(boolean; default: `0`)_

Decode GPS coordinates into human-readable location names using a reverse-geocoding service.

#### `location_decoding_timeout`
_(integer; default: `30`)_ <span class="expert-tag">Expert</span>

Timeout in seconds for reverse-geocoding queries.

#### `location_show`
_(boolean; default: `1`)_

Show the decoded location name in the photo details sidebar (only affects the decoded location, not raw coordinates).

#### `location_show_public`
_(boolean; default: `0`)_

Show decoded location names to anonymous users.

#### `gps_coordinate_display`
_(boolean; default: `1`)_

Display raw latitude/longitude coordinates in the photo details. Disabling this hides GPS coordinates from all users.

#### `gps_coordinate_display_public`
_(boolean; default: `0`)_

Show GPS coordinates to anonymous users.

---

## RSS

#### `rss_enable`
_(boolean; default: `0`)_

Enable the RSS feed at `/feed`.

#### `rss_title`
_(string; default: empty)_

Channel title of the RSS feed. Leave empty to use the default.

#### `rss_description`
_(string; default: empty)_

Channel description of the RSS feed. Leave empty to use the default.

#### `rss_max_items`
_(positive integer; default: `100`)_

Maximum number of items in the RSS feed.

#### `rss_recent_days`
_(positive integer; default: `7`)_

Include photos uploaded within the last X days in the RSS feed.

---

## Sensitive Albums

Controls how albums marked as sensitive (NSFW) are handled.

#### `nsfw_visible`
_(boolean; default: `1`)_

Show sensitive albums by default (no blurring or hiding).

#### `nsfw_warning`
_(boolean; default: `0`)_

Display a warning the first time a sensitive album is opened.

#### `nsfw_blur`
_(boolean; default: `0`)_

Blur the cover thumbnail of sensitive albums.

#### `nsfw_banner_blur_backdrop`
_(boolean; default: `0`)_

Use a blurred backdrop for the sensitive-album warning instead of a solid dark-red overlay.

#### `nsfw_banner_override`
_(string; default: empty)_ <span class="expert-tag">Expert</span>

Custom HTML warning text for sensitive albums. **This field is not sanitized — use with care.**

#### `nsfw_warning_admin`
_(boolean; default: `0`)_

Show the sensitive-album warning to logged-in users as well.

#### `flow_blur_nsfw_enabled`
_(boolean; default: `1`)_

Blur sensitive album photos in the Flow view. Users can un-blur by clicking on the album.

#### Sensitive content exclusions

The following settings hide sensitive album content from specific features (all default to `1`):

| Key | Description |
|-----|-------------|
| `hide_nsfw_in_flow` | Hide sensitive albums from the Flow view |
| `hide_nsfw_in_frame` | Hide sensitive photos from Frame mode |
| `hide_nsfw_in_landing_page` | Hide sensitive photos from the landing page (e.g. random backgrounds) |
| `hide_nsfw_in_map` | Hide sensitive photos from Map views |
| `hide_nsfw_in_person_albums` | Hide sensitive photos from Person Albums |
| `hide_nsfw_in_rss` | Hide sensitive photos from the RSS feed |
| `hide_nsfw_in_search` | Hide sensitive photos from Search results |
| `hide_nsfw_in_sitemap` | Leave sensitive albums, and every album inside them, out of the sitemap |
| `hide_nsfw_in_smart_albums` | Hide sensitive photos from Smart Albums |
| `hide_nsfw_in_tag_albums` | Hide sensitive photos from Tag Albums |
| `hide_nsfw_in_tag_listing` | Hide sensitive photos from tag photo listings |
| `hide_nsfw_in_timeline` | Hide sensitive photos from the Timeline |

---

## Back Home

Add a configurable "back" button in the gallery header, useful for embedding Lychee in a larger site.

#### `back_button_enabled`
_(boolean; default: `0`)_

Enable the back/home button in the gallery.

#### `back_button_text`
_(string; default: `Return to Home`)_

Label text for the back button.

#### `back_button_url`
_(string; default: `/`)_

URL the back button links to.

---

## Cache

Server-side caching of album and photo listings. This section is only listed on the Settings page when `ENABLE_CACHING=true` is set in `.env` (see [Configuration](/docs/getting-started/configuration/)); without it, Lychee does not use the managed cache at all.

#### `cache_enabled`
_(boolean; default: `0`)_

Formerly enabled the cache of whole responses, which has been removed. Its only remaining effect: while enabled, albums cannot be password-protected. Leave it disabled.

#### `cache_ttl`
_(positive integer; default: `86400`)_ <span class="se-tag">SE</span>

Lifetime in seconds of the former response cache. Currently has no effect.

#### `cache_event_logging`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Write a log line for cache events (hits, misses, writes, deletions). This can produce a large amount of logs.

#### `managed_cache_enabled`
_(boolean; default: `1`)_

Cache permission-filtered query results, such as sub-album and photo listings, to speed up the gallery.

#### `managed_cache_ttl`
_(positive integer; default: `3600`)_

Number of seconds managed cache entries are kept. A longer lifetime saves more resources but listings can stay outdated until the related cache entries are invalidated.

#### `managed_cache_albums_enabled`
_(boolean; default: `1`)_

Use the managed cache for album listings (sub-albums, gallery root, tag pages). Both this and `managed_cache_enabled` must be on.

---

## Pro <span class="se-tag">SE</span>

Advanced engagement and presentation features. They require Lychee SE, or Lychee Pro where marked.

#### `client_side_favourite_enabled`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Allow visitors to mark photos as their favourites. Favourites are stored in the browser's local storage.

#### `metrics_enabled`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Enable view/share/download statistics on photos and albums. When enabled, anonymous users are counted.

#### `metrics_logged_in_users_enabed`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Count logged-in users in statistics (admin users are excluded).

#### `metrics_access`
_(enum: `admin|owner|logged-in users|public`; default: `admin`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Who can see album/photo statistics.

#### `live_metrics_enabled`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Enable live metrics providing an activity history of your gallery.

#### `live_metrics_access`
_(enum: `admin|logged-in users`; default: `admin`)_ <span class="se-tag">SE</span>

Who can view live metrics.

#### `live_metrics_max_time`
_(positive integer; default: `30`)_ <span class="se-tag">SE</span>

Maximum retention period for live metrics data, in days.

#### `live_metrics_result_limit`
_(positive integer; default: `1000`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Maximum number of live metrics entries shown; older entries beyond this limit are not displayed. Events of the same kind on the same item within one minute count as one entry.

#### `live_metrics_cleanup`
_(enum: `deferred|sync|disabled`; default: `deferred`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

When expired live metrics are deleted: `deferred` = after the live metrics are sent; `sync` = before they are read; `disabled` = never (expired entries are still hidden).

#### `album_enhanced_display_enabled`
_(boolean; default: `0`)_ <span class="pro-tag">Pro</span>

Use the enhanced album header: a bigger title, an "Open gallery" button and a customisable title style.

#### `album_header_size`
_(enum: `half_screen|full_screen`; default: `half_screen`)_ <span class="pro-tag">Pro</span>

Size of the album header image.

#### `album_header_landing_title_enabled`
_(boolean; default: `0`)_ <span class="pro-tag">Pro</span>

Display the landing page title (`landing_title`) at the bottom of the enhanced album header. Requires `album_enhanced_display_enabled`.

#### `culling_enabled`
_(boolean; default: `0`)_ <span class="pro-tag">Pro</span>

Enable culling: pick, reject and colour labels on each photo of an album. When disabled, nobody can set or see them and rejected photos are not hidden; stored values are kept. (v8 only)

#### `culling_visibility`
_(enum: `anonymous|authenticated|editor`; default: `editor`)_ <span class="pro-tag">Pro</span>

Who sees pick, reject and colour labels, in every album: `anonymous` = everyone who can open the album; `authenticated` = logged-in users who can open it; `editor` = users who may edit it. Administrators always see them, and users allowed to cull can set them without seeing them. (v8 only)

#### `rejected_photos_visibility`
_(enum: `shown|hidden_from_visitors|hidden_from_everyone`; default: `shown`)_ <span class="pro-tag">Pro</span>

Who rejected photos are hidden from, in every album. Visitors are guests who are not logged in. Users who see culling labels see rejected photos dimmed, or can reveal them when they are hidden from everyone. (v8 only)

#### `comments_enabled`
_(boolean; default: `0`)_ <span class="pro-tag">Pro</span>

Enable [comments](/docs/se/comments/) on albums and their photos. Each album must also turn them on, unless `comments_default` is on. When disabled, nobody can read or write comments; stored comments are kept. (v8 only)

#### `comments_default`
_(boolean; default: `0`)_ <span class="pro-tag">Pro</span>

Albums left on Default take comments. Requires `comments_enabled`. (v8 only)

#### `comments_guest_enabled`
_(boolean; default: `0`)_ <span class="pro-tag">Pro</span>

Let visitors who are not logged in read and write comments, under a name they type, in the albums that take guest comments. When disabled, they see no comments anywhere. Requires `comments_enabled`. (v8 only)

#### `comments_guest_default`
_(boolean; default: `0`)_ <span class="pro-tag">Pro</span>

Albums left on Default take guest comments. Requires `comments_guest_enabled`. (v8 only)

---

## Privacy Options

Settings to restrict image URL access and protect photo metadata.

#### `temporary_image_link_enabled`
_(boolean; default: `0`)_

Serve all images via signed (temporary) URLs to prevent hotlinking and unauthorized direct access.

#### `temporary_image_link_when_logged_in`
_(boolean; default: `0`)_

Use temporary image links for logged-in users as well.

#### `temporary_image_link_when_admin`
_(boolean; default: `0`)_

Use temporary image links for admin users as well.

#### `temporary_image_link_life_in_seconds`
_(positive integer; default: `86400`)_ <span class="expert-tag">Expert</span>

Lifetime of temporary image links in seconds (default 24 hours). If you use request caching, set this higher than your cache expiration time.

#### `secure_image_link_enabled`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Encrypt image links so that the file paths cannot be guessed. On v7 this requires Lychee SE. On v8, AES-secured links are available to everyone, without a license: photos a viewer cannot see in full resolution are always served through encrypted links, and this setting extends the encryption to every local image URL. See [Secure Image Links](/docs/se/aes-links/).

#### `exif_disabled_for_all`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Disable the details and overlay panels in the front end. Note: this does not remove the data from API responses.

#### `file_name_hidden`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Hide photo titles from anonymous users. Logged-in users can still see titles.

---

## Flow <span class="se-tag">SE</span>

The Flow module displays albums as a social-media-style feed. Only albums containing photos are shown; albums with only child albums are excluded.

#### `flow_enabled`
_(boolean; default: `1`)_

Enable the Flow view.

#### `flow_public`
_(boolean; default: `0`)_

Allow anonymous users to access the Flow.

#### `flow_strategy`
_(enum: `auto|opt-in`; default: `auto`)_ <span class="se-tag">SE</span>

How albums are included in the Flow: `auto` includes all albums; `opt-in` includes only albums with Flow explicitly enabled.

#### `flow_base`
_(string; default: empty)_ <span class="expert-tag">Expert</span>

Album ID used as the root for the Flow. Leave empty to use the gallery root.

#### `flow_include_sub_albums`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Include all descendants of the base album, not just direct children.

#### `flow_include_photos_from_children`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

When an album has no photos but has children, display photos from those children. **Not recommended** — can cause memory exhaustion and slowdowns.

#### `flow_max_items`
_(positive integer; default: `10`)_ <span class="expert-tag">Expert</span>

Number of albums loaded per Flow page. Lower = more requests; higher = more memory usage.

#### `flow_open_album_on_click`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Navigate to the album when clicking a Flow card (instead of opening the photo viewer directly).

#### `flow_display_open_album_button`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Show an "Open Album" button on each Flow card.

#### `flow_image_header_enabled`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Show an image header at the top of each Flow card featuring the album cover.

#### `flow_image_header_cover`
_(enum: `cover|fit`; default: `cover`)_ <span class="se-tag">SE</span>

How the header image fills the card header: `cover` crops to fill; `fit` scales to fit.

#### `flow_image_header_height`
_(positive integer; default: `24`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Height of the image header in `rem`.

#### `flow_carousel_enabled`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Show a photo carousel below the image header on each Flow card.

#### `flow_carousel_height`
_(positive integer; default: `6`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Height of the photo carousel in `rem`.

#### `flow_highlight_first_picture`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Use the first photo in the album as the main image instead of the album cover.

#### `flow_min_max_enabled`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Display the min/max date range of the album's photos on Flow cards.

#### `flow_min_max_order`
_(enum: `older_younger|younger_older`; default: `older_younger`)_ <span class="expert-tag">Expert</span>

Which date (older or newer) appears first in the Flow min/max date display.

#### `flow_display_statistics`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Show view, share, and download counts on Flow cards.

#### `flow_compact_mode_enabled`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Clamp the description to 3 lines and hide extra information (photo count, child count). A "Show more" button expands the card.

#### Flow date format settings <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Accepts [PHP date format strings](https://www.php.net/manual/en/datetime.format.php):

| Key | Default | Used for |
|-----|---------|----------|
| `date_format_flow_published` | `M j, Y, g:i:s A e` | Album published date shown on Flow cards |
| `date_format_flow_min_max` | `F Y` | Min/max date range on Flow cards |

---

## Watermarker <span class="se-tag">SE</span>

Automatically apply a watermark image to uploaded photos. **Warning:** enabling watermarking approximately doubles file-storage usage on your server.

The watermark image is specified by its photo ID (the 24-character identifier visible in the photo's URL). A PNG with transparent background is recommended.

#### `watermark_enabled`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Enable watermarking of uploaded photos.

#### `watermark_photo_id`
_(string; default: empty)_ <span class="se-tag">SE</span>

Photo ID (24-character sequence) of the image to use as the watermark.

#### `watermark_public`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Show watermarked versions to anonymous users.

#### `watermark_logged_in_users_enabled`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Show watermarked versions to logged-in users.

#### `watermark_original`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Also apply the watermark to the original photo (not just intermediate sizes).

#### `watermark_size`
_(positive integer; default: `50`)_ <span class="se-tag">SE</span>

Watermark size as a percentage of the image area (1–100%).

#### `watermark_opacity`
_(positive integer; default: `75`)_ <span class="se-tag">SE</span>

Watermark opacity (1–100%). Values below 25 are nearly invisible.

#### `watermark_position`
_(enum: `top-left|top|top-right|left|center|right|bottom-left|bottom|bottom-right`; default: `center`)_ <span class="se-tag">SE</span>

Position of the watermark on the image.

#### `watermark_shift_type`
_(enum: `relative|absolute`; default: `relative`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Whether the position shift is relative to image size or in absolute pixels.

#### `watermark_shift_x` / `watermark_shift_x_direction`
_(integer / enum: `left|right`; defaults: `0` / `right`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Horizontal offset and direction of the watermark from its anchor position.

#### `watermark_shift_y` / `watermark_shift_y_direction`
_(integer / enum: `up|down`; defaults: `0` / `up`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Vertical offset and direction of the watermark from its anchor position.

#### `watermark_random_path`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Store watermarked images at a random path (harder to guess). When disabled, a suffix is appended to the original path.

#### `watermark_optout_disabled`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Prevent users from opting out of watermarking during upload. All photos will be watermarked according to global settings.

#### `watermark_auto_color`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Choose the light or dark watermark automatically: a photo gets the dark watermark when the area under the watermark on its largest watermarked size is brighter than `watermark_dark_threshold`, otherwise the light one (`watermark_photo_id`). A photo can be set to Automatic, Light or Dark in its edit form. See [Light and dark watermarks](/docs/se/watermarking/#light-and-dark-watermarks).

#### `watermark_photo_id_dark`
_(string; default: empty)_ <span class="se-tag">SE</span>

Photo ID (24-character sequence) of the dark version of the watermark, with the same aspect ratio as the light one. Empty: the light watermark is always used.

#### `watermark_dark_threshold`
_(integer, 0–100; default: `55`)_ <span class="se-tag">SE</span>

Mean brightness of the area under the watermark from which the dark watermark is used: 0 = black, 100 = white. Lower values use the dark watermark more often; `100` never picks it.

---

## Renamer <span class="se-tag">SE</span>

Automatically rename photos and albums on upload or sync import based on configurable rules.

**Note:** renaming is likely to interfere with fast duplicate detection for items renamed via sync.

#### `renamer_enabled`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Enable the renamer module.

#### `renamer_enforced`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Apply the instance-owner's renaming rules regardless of individual user settings.

#### `renamer_enforced_before`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Apply owner rules before user rules.

#### `renamer_enforced_after`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Apply owner rules after user rules.

#### `renamer_photo_title_enabled`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Apply renamer rules to photo titles on upload/import.

#### `renamer_album_title_enabled`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Apply renamer rules to album titles on creation.

---

## Photo Star Rating

Enable users to rate photos on a 1–5 star scale.

#### `rating_enabled`
_(boolean; default: `1`)_

Master switch for the photo rating feature.

#### `rating_public`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Allow all users (including anonymous visitors) to see photo ratings.

#### `rating_show_only_when_user_rated`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Only display ratings after the current user has submitted their own rating.

#### `rating_show_avg_in_details`
_(boolean; default: `1`)_

Show the average rating (and rating count) in the photo details sidebar instead of the user's personal rating.

#### `rating_photo_view_mode`
_(enum: `always|hover|never`; default: `hover`)_ <span class="se-tag">SE</span>

When to show the rating overlay in the full photo view.

#### `rating_show_avg_in_photo_view`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Show the average rating in the full photo view instead of the user's personal rating.

#### `rating_album_view_mode`
_(enum: `always|hover|never`; default: `hover`)_ <span class="se-tag">SE</span>

When to show the rating on photo thumbnails in the album view.

#### `rating_show_avg_in_album_view`
_(boolean; default: `1`)_

Show the average rating on photo thumbnails instead of the user's personal rating.

---

## Webshop <span class="pro-tag">Pro</span>

Sell your photos directly from the gallery. See the [Webshop documentation](/docs/webshop/overview/) for the full setup. These settings are hidden when `WEBSHOP_ENABLED=false` is set in `.env`.

:::caution
Lychee is released under the MIT license: LycheeOrg is not responsible nor liable for any issue or loss arising from the use of the webshop module or its payment processing. Check that your setup works correctly and securely before using it in production.
:::

#### `webshop_enabled`
_(boolean; default: `0`)_ <span class="pro-tag">Pro</span>

Enable the webshop: albums and photos can be set as purchasable items.

#### `webshop_currency`
_(currency; default: `EUR`)_ <span class="pro-tag">Pro</span>

Currency in which prices are displayed and charged, as an ISO 4217 code (e.g. `EUR`, `USD`).

#### `webshop_default_description`
_(string; default: `No description provided.`)_ <span class="pro-tag">Pro</span>

Description used for a purchasable album or photo when none is provided.

#### `webshop_allow_guest_checkout`
_(boolean; default: `1`)_ <span class="pro-tag">Pro</span>

Allow customers to check out without creating an account.

#### `webshop_terms_url`
_(string; default: empty)_ <span class="pro-tag">Pro</span>

Optional URL of your Terms and Conditions page.

#### `webshop_privacy_url`
_(string; default: empty)_ <span class="pro-tag">Pro</span>

Optional URL of your Privacy Policy page.

#### `webshop_default_price_cents`
_(integer; default: `0`)_ <span class="pro-tag">Pro</span>

Default price of new purchasable items, in cents.

#### `webshop_default_license`
_(enum: `personal|commercial|extended`; default: `personal`)_ <span class="pro-tag">Pro</span>

Default license type of new purchasable items.

#### `webshop_default_size`
_(enum: `medium|medium2x|original|full`; default: `medium`)_ <span class="pro-tag">Pro</span>

Default size of new purchasable items. `original` is the largest file uploaded to Lychee and can be downloaded right away; `full` is the largest size the photographer can export, which requires an extra export before the order can be delivered.

#### `webshop_offline`
_(boolean; default: `0`)_ <span class="pro-tag">Pro</span>

Keep the webshop offline: all payment processing is skipped and orders are marked as `OFFLINE` instead of going through the payment flow.

#### `webshop_lycheeorg_disclaimer_enabled`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span> <span class="pro-tag">Pro</span>

Show the LycheeOrg non-liability disclaimer on the order page. Disabling this removes the disclaimer.

#### `webshop_auto_fulfill_enabled`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span> <span class="pro-tag">Pro</span>

Once a payment is completed, automatically make the purchased content available to the customer when possible.

#### `webshop_manual_fulfill_enabled`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span> <span class="pro-tag">Pro</span>

When an admin clicks _Mark as Delivered_, automatically make the purchased content available to the customer when possible.

---

## Contact <span class="se-tag">SE</span>

Manage a contact form that visitors can use to send messages.

#### `contact_form_enabled`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Enable the contact form on the website.

#### `contact_form_security_question`
_(string; default: empty)_ <span class="se-tag">SE</span>

Optional security question shown on the contact form. Leave empty to skip.

#### `contact_form_security_answer`
_(string; default: empty)_ <span class="se-tag">SE</span>

Expected answer to the security question (case-insensitive). Ignored when the question is empty.

#### `contact_form_custom_consent_required`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Require users to check a consent checkbox before submitting the contact form (e.g. for GDPR compliance).

#### `contact_form_custom_privacy_url`
_(string; default: empty)_ <span class="pro-tag">Pro</span>

URL of your privacy policy, shown as a link next to the consent text when consent is required.

#### `contact_form_header`
_(string; default: empty)_ <span class="expert-tag">Expert</span> <span class="pro-tag">Pro</span>

Custom header of the contact form page. Leave empty for the default.

#### `contact_form_headline`
_(string; default: empty)_ <span class="expert-tag">Expert</span> <span class="pro-tag">Pro</span>

Short description or instructions shown on the contact form. Leave empty for the default.

#### `contact_form_contact_method`
_(string; default: empty)_ <span class="expert-tag">Expert</span> <span class="pro-tag">Pro</span>

Label telling visitors how they will be contacted back (e.g. email, phone). It is only a label and has no functional effect. Leave empty for the default.

#### `contact_form_message_label`
_(string; default: empty)_ <span class="expert-tag">Expert</span> <span class="pro-tag">Pro</span>

Custom label of the message field, e.g. to ask visitors for specific information instead of a plain "Message".

#### `contact_form_message_answer`
_(string; default: empty)_ <span class="expert-tag">Expert</span> <span class="pro-tag">Pro</span>

Optional sample answer, shown as placeholder text in the message field.

#### `contact_form_custom_consent_text`
_(string; default: empty)_ <span class="expert-tag">Expert</span> <span class="pro-tag">Pro</span>

Custom text of the consent checkbox, when consent is required.

#### `contact_form_custom_submit_button_text`
_(string; default: empty)_ <span class="expert-tag">Expert</span> <span class="pro-tag">Pro</span>

Custom text of the submit button. Defaults to "Send Message".

#### `contact_form_thank_you_message`
_(string; default: empty)_ <span class="expert-tag">Expert</span> <span class="pro-tag">Pro</span>

Custom message shown after the form is submitted. Defaults to "Thank you for your message. We will get back to you soon."

#### `contact_form_enabled_on_gallery`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Show a link to the contact form at the bottom of the gallery page. (v8 only)

#### `contact_form_enabled_on_album`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Show a link to the contact form at the bottom of album pages. (v8 only)

#### `contact_form_enabled_for_logged_in`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Also offer the contact form to logged-in users. When disabled, only guests see the contact form link.

---

## AI Vision

Integrates with an external AI service for facial recognition, person management, and automatic face scanning.

Facial recognition and NSFW classification are part of Lychee v8: these settings are only listed on the Settings page when v8 is enabled (and `AI_VISION_ENABLED` is not set to `false` in `.env`). See [Facial Recognition](/docs/features/facial-recognition/) and [NSFW Classification](/docs/se/nsfw-classification/).

#### `ai_vision_enabled`
_(boolean; default: `0`)_

Master switch for the AI Vision subsystem. When disabled, all AI Vision endpoints and UI elements are inactive.

#### `ai_vision_face_enabled`
_(boolean; default: `0`)_

Enable facial recognition. Requires `ai_vision_enabled = 1`. When disabled, face detection endpoints, People pages, and auto-scan on upload are inactive.

#### `ai_vision_face_permission_mode`
_(enum: `public|private|privacy-preserving|restricted`; default: `restricted`)_

Controls who can view person records, face overlays, and manage faces.

#### `ai_vision_face_overlay_enabled`
_(boolean; default: `1`)_

Show face bounding-box overlays on photos. When disabled, no face overlays are shown anywhere in the UI.

#### `ai_vision_face_overlay_default_visibility`
_(enum: `visible|hidden`; default: `visible`)_ <span class="expert-tag">Expert</span>

Whether face overlays are visible or hidden by default when a photo is opened. Users can toggle with the `P` key.

#### `ai_vision_face_recognition_warning`
_(boolean; default: `1`)_

Display a legal warning about facial recognition on the Face Clusters and Face Maintenance pages.

#### `ai_vision_face_queue_limit`
_(positive integer; default: `500`)_ <span class="expert-tag">Expert</span>

Maximum number of unnamed faces loaded at once in the quick naming view; more are fetched when the end is reached.

#### `ai_vision_face_selfie_confidence_threshold`
_(string; default: `0.8`)_ <span class="expert-tag">Expert</span>

Minimum confidence score (0.0–1.0) required to automatically link a person via selfie upload.

#### `ai_vision_face_person_is_searchable_default`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Default searchability flag when a new Person record is created.

#### `ai_vision_face_allow_user_claim`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Allow regular users to claim a Person record to link it to their account. Admins can always claim/unclaim.

#### `ai_vision_face_birthdate_display_enabled`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Show the birthdates of people to logged-in users. Guests never see birthdates; admins and the user linked to a person always see that person's birthdate. A person can also hide their birthdate from other users.

#### `ai_vision_face_age_display_enabled`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Show the ages of people to logged-in users, computed from their birthdate: on their faces, on their photos (at the date the photo was taken) and on their card. Guests never see ages; admins and the user linked to a person always see that person's age. A person can also hide their age from other users.

#### `ai_vision_nsfw_enabled`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Enable automatic NSFW classification of uploaded photos via the external AI service.

#### `ai_vision_nsfw_preset`
_(enum: `default|strict|moderation|nude_female|permissive|social_media`; default: `default`)_ <span class="se-tag">SE</span>

Detection preset controlling NSFW classifier sensitivity and which labels trigger each action.

#### NSFW action settings <span class="se-tag">SE</span>

These settings control what happens when a block-level NSFW finding is detected, per user trust level:

| Key | Options | Default | Applied to |
|-----|---------|---------|------------|
| `ai_vision_nsfw_check_block_action` | `block\|moderate` | `block` | Check-level users |
| `ai_vision_nsfw_monitor_block_action` | `block\|moderate` | `moderate` | Monitor-level users |
| `ai_vision_nsfw_trust_but_verify_block_action` | `block\|moderate` | `moderate` | Trust-but-verify users |
| `ai_vision_nsfw_trust_block_action` | `block\|moderate\|approve` | `approve` | Trusted users |

`block` permanently deletes the photo; `moderate` holds it for admin review; `approve` logs the finding but takes no action.

#### `ai_vision_nsfw_sensitive_album_action`
_(enum: `mark_album|nothing`; default: `mark_album`)_ <span class="se-tag">SE</span>

Whether a sensitive-tier NSFW finding causes the photo's album(s) to be marked as sensitive.

#### `ai_vision_nsfw_sensitive_no_album_action`
_(enum: `skip|moderate`; default: `skip`)_ <span class="se-tag">SE</span>

Fallback when a sensitive finding fires on an unsorted photo with no album. `skip` logs a warning; `moderate` holds the photo for review.

#### `ai_vision_nsfw_scan_trusted_users`
_(boolean; default: `0`)_ <span class="se-tag">SE</span>

Also scan photos uploaded by Trusted users for NSFW content.

#### NSFW hide-on-scan settings <span class="expert-tag">Expert</span> <span class="se-tag">SE</span>

Temporarily hide photos while the NSFW scan is in progress. If the classifier is unavailable, the photo remains hidden until manually approved.

| Key | Default | Applied to |
|-----|---------|------------|
| `ai_vision_nsfw_monitor_hide_on_scan` | `0` | Monitor-level user uploads |
| `ai_vision_nsfw_trust_but_verify_hide_on_scan` | `0` | Trust-but-verify user uploads |
| `ai_vision_nsfw_trust_hide_on_scan` | `0` | Trusted user uploads |

---

## Gestures

Configure touch and scroll gesture behaviour for photo navigation.

#### `is_scroll_to_navigate_photos_enabled`
_(boolean; default: `1`)_

Navigate between photos by scrolling with the mouse wheel in the photo view.

#### `is_swipe_vertically_to_go_back_enabled`
_(boolean; default: `1`)_

Swipe vertically on a photo to return to the album view.

#### `photo_click_action`
_(enum: `overlay|zoom`; default: `overlay`)_

Action of a click on the photo in the photo view: `overlay` = cycle through the overlay contents; `zoom` = a click on the picture zooms to 2× and back, a click on the overlay cycles it. (v8 only)

#### `is_photo_minimap_enabled`
_(boolean; default: `1`)_

Show a minimap while zoomed into a photo, on devices without a touch screen. (v8 only)

#### `is_photo_minimap_enabled_mobile`
_(boolean; default: `1`)_

Show a minimap while zoomed into a photo, on touch devices. (v8 only)

#### `photo_minimap_idle_opacity`
_(integer, 0–100; default: `25`)_

Opacity (%) of the minimap after the fade delay without interaction, on devices without a touch screen. (v8 only)

#### `photo_minimap_idle_opacity_mobile`
_(integer, 0–100; default: `25`)_

Opacity (%) of the minimap after the fade delay without interaction, on touch devices. (v8 only)

#### `photo_minimap_fade_delay`
_(positive integer; default: `2`)_

Seconds without interaction before the minimap fades to its idle opacity. (v8 only)

---

## Users Management

#### `allow_username_change`
_(boolean; default: `1`)_

Allow users to change their own username.

#### `email_login_enabled`
_(boolean; default: `0`)_

Let users sign in with their email address as well as their username. Users without an email address keep signing in with their username.

#### `user_registration_enabled`
_(boolean; default: `0`)_

Allow new users to self-register. When disabled, only admins can create accounts.

#### `default_user_quota`
_(file size; default: `0 B`)_ <span class="se-tag">SE</span>

Default storage quota for new users, as a number followed by `B`, `KB`, `MB`, `GB` or `TB` (e.g. `10GB`). Set to `0 B` to disable quota enforcement.

#### `user_invitation_ttl`
_(positive integer; default: `7`)_ <span class="expert-tag">Expert</span>

Maximum lifetime of invitation links in days. **Note:** invitation links cannot be revoked once issued.

#### `magic_link_enabled`
_(boolean; default: `0`)_ <span class="pro-tag">Pro</span>

Allow signing in with a link sent by email: when a user types an email address in the login form, a button sends a sign-in link to that address. Requires mail to be configured (see [Mailer options](/docs/getting-started/configuration/#mailer-options)). LDAP accounts cannot use it. (v8 only)

#### `magic_link_lifetime`
_(positive integer; default: `5`)_ <span class="pro-tag">Pro</span>

Lifetime of sign-in links in minutes. A link works until it expires, as many times as it is opened. (v8 only)

#### `default_user_trust_level`
_(enum: `check|monitor|trust_but_verify|trusted`; default: `trusted`)_

Default upload trust level assigned to newly created users. `check` = uploads require admin approval; `trusted` = uploads are immediately public.

#### `guest_upload_trust_level`
_(enum: `check|monitor|trust_but_verify|trusted`; default: `check`)_ <span class="se-tag">SE</span>

Upload trust level for anonymous (guest) uploads.

#### `moderation_history_log_system`
_(boolean; default: `1`)_

Record moderation events made by the system (holds at upload, NSFW scan results) in the moderation history.

#### `moderation_history_log_approvals`
_(boolean; default: `1`)_

Record approvals, by an admin or by the system, in the moderation history.

#### `moderation_history_log_nsfw_holds`
_(boolean; default: `1`)_ <span class="se-tag">SE</span>

Record photos held for review after an NSFW scan in the moderation history. Requires `moderation_history_log_system` and NSFW classification.

#### `moderation_skip_delete_confirmation`
_(boolean; default: `0`)_

Delete photos from the moderation queue without asking first. They are deleted at once from all the albums they are in.

#### `grant_new_user_modification_rights`
_(boolean; default: `0`)_

Allow newly created users to edit their own profile.

#### `grant_new_user_upload_rights`
_(boolean; default: `0`)_

Allow newly created users to upload content.

#### `grant_new_user_edit_rights`
_(boolean; default: `0`)_

Allow newly created users to edit, move and delete their own content.

#### `grant_new_user_share_rights`
_(boolean; default: `0`)_

Allow newly created users to share their albums.

#### `oauth_create_user_on_first_attempt`
_(boolean; default: `0`)_

Automatically create a user account on first OAuth login if no matching account exists.

---

## Admin

Low-level administrative and maintenance settings.

#### `version`
_(integer; default: `071301`)_ <span class="expert-tag">Expert</span>

Internal Lychee database schema version; it follows the installed release (`071301` = 7.13.1). **Do not change this.**

#### `dropbox_key`
_(string; default: `disabled`)_

Dropbox API key for the _Import from Dropbox_ feature. Set to `disabled` to mark the feature as unavailable.

#### `check_for_updates`
_(boolean; default: `0`)_

Periodically check GitHub for new Lychee releases and display a notification when one is available.

#### `update_check_every_days`
_(positive integer; default: `3`)_

How often (in days) to check for updates.

#### `hide_version_number`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

Hide the Lychee version number in the login dialog and About screen.

#### `show_keybinding_help_button`
_(boolean; default: `1`)_

Show the keyboard shortcut help button in the gallery header.

#### `show_keybinding_help_popup`
_(boolean; default: `1`)_

Display the keyboard shortcut help popup automatically on login.

#### `owner_id`
_(admin_user; default: `0`)_ <span class="expert-tag">Expert</span>

User ID of the installation owner. **Changing this allows another admin to take over the server.**

#### `zip64`
_(boolean; default: `1`)_ <span class="expert-tag">Expert</span>

Use the Zip64 archive format for downloads (supports files >4 GB and >64k entries). Disable only if your users' unzip tools don't support Zip64.

#### `zip_deflate_level`
_(enum: `-1|0|1|2|3|4|5|6|7|8|9`; default: `6`)_ <span class="expert-tag">Expert</span>

ZIP compression level. `-1` = no compression (STORE method); `0` = DEFLATE with no compression; `1`–`9` = increasing compression (slower but smaller).

#### `enable_propagate_unlock_option`
_(boolean; default: `0`)_ <span class="expert-tag">Expert</span>

When unlocking a password-protected album, also unlock all other albums that share the same password. **Note:** this can expose content unintentionally if multiple users share a password.

#### `default_all_settings`
_(boolean; default: `0`)_

Meant to show all settings on a single page by default (instead of grouped sections). Currently has no effect: the Settings page does not read it.

#### `default_expert_settings`
_(boolean; default: `0`)_

Enable expert mode in settings by default.

#### `default_old_settings`
_(boolean; default: `0`)_

Use the legacy text-input settings view by default.

#### `disable_recursive_permission_check`
_(boolean; default: `1`)_

Disable the recursive permission check on the Diagnostics page to avoid slowdowns on large libraries.

#### `log_max_num_line`
_(positive integer; default: `1000`)_ <span class="expert-tag">Expert</span>

Maximum number of log lines displayed on the Logs page.

#### `maintenance_processing_limit`
_(positive integer; default: `5000`)_

Maximum number of operations processed in a single maintenance run. Lower values reduce the risk of timeouts on large libraries.
