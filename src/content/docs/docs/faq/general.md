---
title: "General FAQ"
description: "Frequently asked questions about Lychee features and usage."
sidebar:
  order: 1
---

## Lychee 8

### How do I switch to the new interface, or back?

One setting in your `.env` chooses the interface of the whole gallery: `V8_ENABLED`. From Lychee 8.0.0 it is `true` by default; before 8.0.0, set it to `true` to try version 8. To go back to the previous interface while it still ships, set `V8_ENABLED=false`. Both use the same database and files: switching converts nothing.

After changing it, recreate the containers (`docker compose up -d --force-recreate`), or on a manual installation clear the caches (`php artisan optimize:clear`) and restart the queue workers (`php artisan queue:restart`). See [Upgrading to version 8](/docs/administration/upgrade-v8/).

### Where are the admin pages?

Open **Admin** in the left menu: the [admin dashboard](/docs/administration/dashboard/) gathers every admin tool. If you prefer the links in the left menu, turn off **Use admin dashboard instead of links in Left menu** (Settings → Basics).

### Why can't I find a setting?

The Settings page hides some settings:

- **expert** settings, until you turn on **Expert Mode** at the top of the page;
- [Supporter Edition](/docs/se/overview/) settings without a licence (turn on **Preview Lychee SE features** to see them), and Pro settings without a Pro licence;
- settings of features that are switched off, such as the webshop or AI vision, and settings that do not apply to Docker installations.

**All settings**, in the side menu of the Settings page, lists every setting you can see.

### My custom CSS no longer works

The new interface has a new structure and new class names: rewrite your rules for it. `user.css` is loaded before Lychee's own styles, so add `!important`, or use more specific selectors. See [Upgrading to version 8](/docs/administration/upgrade-v8/).

### The People menu is missing

**People** appears for signed-in users once facial recognition is set up and turned on: see [Facial Recognition](/docs/features/facial-recognition/#set-it-up).

## Using Lychee

### Which browsers are supported?

Lychee works with any modern, standards-compliant web browser, with JavaScript enabled: the latest versions of Google Chrome, Apple's Safari, Mozilla Firefox, Opera and Microsoft Edge. Internet Explorer is not supported.

If you report an issue, say which browser you use, and its version.

### Which file formats are supported?

Images: `*.jpg`, `*.jpeg`, `*.png`, `*.gif`, `*.webp`, `*.avif`, `*.heic`, `*.heif`, `*.jxl`. Videos: `*.ogv`, `*.mp4`, `*.mpg`, `*.webm`, `*.mov`, `*.m4v`, `*.avi`, `*.wmv`.

When Imagick is available, Lychee also accepts RAW camera files (`*.nef`, `*.cr2`, `*.cr3`, `*.arw`, `*.dng`, `*.orf`, `*.rw2`, `*.raf`, `*.pef`, `*.srw`, `*.nrw`), `*.psd` files and PDF files: it converts them to JPEG and keeps the original file. Other extensions can be allowed with the `raw_formats` setting (`.tex` by default); such files are stored but not processed.

See the [Installation](/docs/getting-started/installation/) section for the server requirements.

### How do I set the thumbnail of an album?

By default, the cover is chosen from the photos of the album and its sub-albums: highlighted photos first, then by the album's photo sorting (or the gallery's, `sorting_photos_col` in the [Settings](/docs/getting-started/settings/#sorting_photos_col)). If only one photo of an album is highlighted, it is the cover. Rejected photos ([culling](/docs/se/culling/)) are never chosen.

To choose the cover yourself, right-click a photo and select **Set Album Cover** (you need the right to edit the album), or pick it in the album's settings.

### How do I create an album inside another album?

Open the album, then press `n` (as **N**ew), or open the **Add** menu (the **+** of the header) and choose **New Album**.

<img src="/docs/img/usage/add-menu.webp" alt="The Add menu: Upload Photo, Take Photo, Import from Link, Import from Server, New Album, New Tag Album, New Person Album." width="350" height="316" loading="lazy" />

See [Albums](/docs/usage/albums/).

### How do I create more users?

Open **Admin** in the left menu, then **Users**. See [Users](/docs/usage/users/).

### Can I upload videos?

Yes. Uploads are sent in chunks, so large files do not require raising `upload_max_filesize`. With the default `upload_chunk_size` of `0 B` (an expert setting), the chunk size is derived from PHP's `upload_max_filesize`, `post_max_size` and `memory_limit`. Make sure your web server accepts requests of that size (for example `client_max_body_size` in nginx).

### Does Lychee use ImageMagick?

Yes, when it is installed, unless you turn off the `imagick` setting.

### How do I change the title of the site?

In **Settings**, section **Basics**, change **Website title**.

### How do I hide smart albums?

In **Settings**, section **Smart & Featured Albums**, turn off the smart albums you do not want (`enable_unsorted`, `enable_highlighted`, `enable_recent`, `enable_on_this_day`, `enable_untagged`…). See [Smart Albums](/docs/features/smart-albums/) for the full list.

### How do I disable the animation when browsing photos?

Turn on **Disable swipe effect on photo viewer** (Settings → Gallery) to stop the slide between photos. To also remove the zoom when a photo opens, add this to your custom CSS (**Settings → Custom CSS & Js**):

```css
div.animate-zoomIn:has(> #imageview) {
  animation: none !important;
}
```

### Special right-click menu doesn't appear for some users?

The right-click menu only lists the actions the user may take. On an album shared with them, that depends on the rights of the share: download, upload, edit, move, delete, highlight… With none of them, there is nothing to show. See [Share with users](/docs/usage/sharing/#share-with-users).

### My login is timing out after two hours, how can this be changed?

Edit your `.env` and change `SESSION_LIFETIME=120` (in minutes).

## Importing

### How do I import a lot of photos at once?

From the command line:

```bash
php artisan lychee:sync /path/to/import
```

It imports every photo of the path, and turns its folders and sub-folders into albums and sub-albums. You can give several folders, or single files. To import into an existing album:

```bash
php artisan lychee:sync /path/to/import --album_id="album ID"
```

Without `--album_id`, the photos go to the top level. With the `import_root_folder_as_album` setting on (the default), the folder you import becomes an album itself: importing `/tmp/import` creates an album `import`.

With Docker, mount the folder to import into the container, for example at `/tmp/import`, then run:

```bash
docker exec -it <container_name> php artisan lychee:sync /tmp/import
```

`lychee:sync` has these options:

- `--album_id[=ALBUM_ID]`: album ID to import to.
- `--owner_id[=OWNER_ID]`: owner ID of the imported photos [default: ID of the first admin user].
- `--resync_metadata[=RESYNC_METADATA]`: re-sync metadata of existing files [default: "1"].
- `--delete_imported[=DELETE_IMPORTED]`: delete the original files [default: "0"].
- `--import_via_symlink[=IMPORT_VIA_SYMLINK]`: import photos via symlink instead of copying the files [default: "0"].
- `--skip_duplicates[=SKIP_DUPLICATES]`: skip photos and albums that already exist in the gallery [default: "0"].
- `--delete_missing_photos[=DELETE_MISSING_PHOTOS]`: delete photos in the album that are not present in the synced directory [default: "0"].
- `--delete_missing_albums[=DELETE_MISSING_ALBUMS]`: delete albums in the parent album that are not present in the synced directory [default: "0"].
- `--dry_run[=DRY_RUN]`: run the delete photos process but do not make any changes [default: "1"].

We strongly recommend setting them explicitly, or at least running `php artisan lychee:sync --help` to see the defaults of your configuration. The `--delete_*` options can have disastrous consequences if you are not careful.

Imports are much faster with a [queue worker](/docs/faq/troubleshooting/#my-workers-are-not-processing-jobs-what-should-i-check) (`QUEUE_CONNECTION=database`).

### Can I use my existing folder structure?

Lychee keeps its own folder structure and database: photos are uploaded or imported into it. But `php artisan lychee:sync` recreates your folders as albums, and with `--import_via_symlink=1` the original files stay where they are.

### Can Lychee watch a folder for new photos?

Schedule `php artisan lychee:sync` with `cron` or a systemd timer. Add `--skip_duplicates=1` so that photos already imported are skipped.

Each user can also have a **Server import path** (set by the owner of the installation in the user's dialog). With the `sync_users_server_paths` setting on, `php artisan lychee:sync` without a path imports every user's folder into their own library: schedule that single command.

## Customising

### How do I use a custom font on the landing page?

Lychee's interface uses Libre Franklin. To use another font, add CSS in **Settings → Custom CSS & Js**, in one of two ways.

**Self-hosted font files.** Put the font files (WOFF2, one per weight) in a folder your web server serves, declare them with `@font-face`, then apply the font:

```css
@font-face {
    font-family: "My Font";
    font-style: normal;
    font-weight: 400;
    src: url("<font URL for weight 400>") format("woff2");
}
/* one @font-face per weight: the landing pages use weights from 100 to 700 */

#landing,
#landing * {
    font-family: "My Font", sans-serif !important;
}
```

`#landing` covers every layout of the [landing page](/docs/se/landing-page/). To change the font of the whole interface, use `html, body` instead. `!important` is needed because your CSS is loaded before Lychee's own.

**An external font service**, such as Google Fonts. Replace the `@font-face` blocks with an `@import`:

```css
@import url("https://fonts.googleapis.com/css2?family=Nunito:wght@200;400;700&display=swap");

#landing,
#landing * {
    font-family: "Nunito", sans-serif !important;
}
```

The Content Security Policy must then allow the service. For the font files, set this in your `.env`, keeping `'self'` so that Lychee's own fonts still load:

```ini
SECURITY_HEADER_CSP_FONT_SRC="'self',https://fonts.gstatic.com"
```

For the stylesheet there is no variable: add the service to the `style-src` entry of the `csp` array in `config/secure-headers.php`:

```php
		'style-src' => [
			'self' => true,
			'unsafe-inline' => true, // We need this one due to direct styles (not just style classes) applied by JavaScript
			'allow' => [
				'https://fonts.googleapis.com',
			],
		],
```

With Docker, that file is part of the image, and this change is lost when the image is updated: self-hosted fonts avoid it.

### How do I add custom scripts?

Use **Settings → Custom CSS & Js**, or edit `public/dist/custom.js` (and `public/dist/user.css` for styles). With Docker, these files are inside the image: mount them from your host, as shown in [Docker](/docs/getting-started/docker/), or your changes are lost when the container is recreated.

## Security and access

### What headers do I need to call the API from a script?

Create a personal API token in your profile, and send it in the `Authorization: Bearer <token>` header. A request with a token is authenticated as your user and skips the CSRF protection, so you do not need to sign in first. See [API](/docs/administration/api/#authentication-and-csrf).

### How is the upload folder protected?

Lychee can protect the addresses of your photo files in two ways, which can be combined:

- **Temporary links** (free, [`temporary_image_link_enabled`](/docs/getting-started/settings/#temporary_image_link_enabled)): image addresses expire, which stops hot-linking.
- **Encrypted links**: photos a visitor may not see at full size always get encrypted addresses, in every edition; [`secure_image_link_enabled`](/docs/getting-started/settings/#secure_image_link_enabled) <span class="se-tag">SE</span> encrypts every image address.

See [Secure Image Links](/docs/se/aes-links/).

### How do I reset a username or password?

From the command line, `php artisan lychee:update_user <username> <password>` sets a new password for an existing user. To create a new admin account instead, use `php artisan lychee:create_user <username> <password> --may-administrate` (the password can also come from the `LYCHEE_CREATE_USER_PASSWORD` environment variable). The former `lychee:reset_admin` command no longer does anything.

### How can I see the correct client IP address behind Cloudflare?

Set `TRUSTED_PROXIES` in your `.env` to the IP ranges of Cloudflare (comma separated), or to `*` to trust any proxy in front of Lychee. The value is read by [config/trustedproxy.php](https://github.com/LycheeOrg/Lychee/blob/master/config/trustedproxy.php).

## About the project

### What is new?

See the [Release Notes](/docs/getting-started/releases/).

### How can I contact the LycheeOrg organization?

Join us on Discord: https://discord.gg/JMPvuRQcTf
