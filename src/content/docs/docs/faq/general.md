---
title: "General FAQ"
description: "Frequently asked questions about Lychee features and usage."
sidebar:
  order: 1
---

### Which browsers are supported?

Lychee should work with any modern, standards-compliant web browser (note that having JavaScript enabled is a hard dependency). Lychee does take advantage of several HTML5 features, such as the `<video>` tag, responsive image sizing using `srcset`, or link data prefetching. In particular, Lychee supports the latest versions of Google Chrome, Apple's Safari, Mozilla Firefox, Opera, and Microsoft Edge. Internet Explorer is not supported.

If you experience any issues with Lychee and wish to report it, make sure to specify the browser you're using and the version of it.

### Which file formats are supported?

Lychee supports major image formats, and since version 3.2.1 some video formats as well. Specifically, `*.jpg`, `*.jpeg`, `*.png`, `*.gif`, `*.webp`, `*.avif`, `*.heic`, `*.heif`, `*.jxl`, `*.ogv`, `*.mp4`, `*.mpg`, `*.webm`, `*.mov`, `*.m4v`, `*.avi` and `*.wmv` are accepted.

When Imagick is available, RAW camera files (`*.nef`, `*.cr2`, `*.cr3`, `*.arw`, `*.dng`, `*.orf`, `*.rw2`, `*.raf`, `*.pef`, `*.srw`, `*.nrw`) and `*.psd` files are also accepted: Lychee converts them to JPEG and keeps the original file. PDF files are accepted as well.
Other extensions can be allowed with the `raw_formats` setting; such files are stored but not processed.

See the [Installation](/docs/getting-started/installation/) section for more information.

### How to mass import photos?

Lychee supports mass import of photos via the command line. You can use the following command to import photos from a given path:

```bash
php artisan lychee:sync /path/to/import
```

This command will import all photos from the specified path, creating albums for each folder and subfolder. You can also specify an album ID to import photos into a specific album:

```bash
php artisan lychee:sync /path/to/import --album_id="album ID"
```

If you want to do this within docker, then we recommend you mount the volume containing the photos to be imported to a temporary location in the container, for example `/tmp/import`, and then run the command:

```bash
docker exec -it <container_name> php artisan lychee:sync /tmp/import
```

This will create an album `import` in which all the photos will be imported. You can then move the photos to the desired albums using the web interface. Note that this import is recursive, so any subfolders will be imported as subalbums.

Note that `lychee:sync` has a few options:

- `--album_id[=ALBUM_ID]`: Album ID to import to.
- `--owner_id[=OWNER_ID]`: Owner ID of imported photos [default: ID of the first admin user]
- `--resync_metadata[=RESYNC_METADATA]`: Re-sync metadata of existing files [default: "1"]
- `--delete_imported[=DELETE_IMPORTED]`: Delete the original files [default: "0"]
- `--import_via_symlink[=IMPORT_VIA_SYMLINK]`: Import photos via symlink instead of copying the files [default: "0"]
- `--skip_duplicates[=SKIP_DUPLICATES]`: Skip photos and albums if they already exist in the gallery [default: "0"]
- `--delete_missing_photos[=DELETE_MISSING_PHOTOS]`: Delete photos in the album that are not present in the synced directory [default: "0"]
- `--delete_missing_albums[=DELETE_MISSING_ALBUMS]`: Delete albums in the parent album that are not present in the synced directory [default: "0"]
- `--dry_run[=DRY_RUN]`: Run the delete photos process but do not make any changes [default: "1"]

We strongly recommend to specify those or at least run `php artisan lychee:sync --help` to understand the default values of those options as they are specified with your configuration. The `--delete_xxx` can have disastrous consequences if you are not careful.


### What is new?

Take a look at the [Release Notes](/docs/getting-started/releases/) to see what's new.

### How can I easily contact the LycheeOrg organization?

There is a discord associated with the project, feel free to join us there: https://discord.gg/JMPvuRQcTf

### How can I set thumbnails for my albums?

Thumbnails are selected automatically from the photos inside the album (and any subalbums) based on the photo sorting order specified in the [Settings](/docs/getting-started/settings/#sorting_photos_col). _Precedence is given to highlighted (formerly starred) photos_. In practical terms, if only one photo inside an album is highlighted, that photo is guaranteed to be the top thumbnail.

You can also choose the cover yourself: right-click a photo and select _Set Album Cover_.

### Is it possible to create folders inside another folder? If so, how to do that?

Either press `n` (as **N**ew) or use the add menu.

![Screenshot](/docs/img/create-album.png)

### What headers need to be used to authenticate against the API from a script?

The `api_key` setting no longer exists. Instead, create a personal API token from your profile page and send it in the `Authorization: Bearer <token>` header.
A request carrying a token is authenticated as your user and skips the CSRF protection, so you do not need to log in first.

See [API](/docs/administration/api/#authentication-and-csrf) for the details.

The related code is available [here](https://github.com/LycheeOrg/Lychee/blob/master/app/Http/Middleware/VerifyCsrfToken.php)

### Can I use my existing folder structure?

Not at this time. Lychee currently uses its own folder structure and database. Please upload or import all your photos to use them.
However, `php artisan lychee:sync` (see above) recreates your folders as albums, and with `--import_via_symlink=1` the original files stay where they are.

### Can I upload videos?

Yes. Uploads are sent in chunks (setting `upload_chunk_size`; with the default `0 B` the chunk size is derived from PHP's `upload_max_filesize`, `post_max_size` and `memory_limit`), so large files do not require raising `upload_max_filesize`.
Make sure your web server accepts request bodies of that chunk size (e.g. `client_max_body_size` in nginx).

### Is it possible to create multiple users?

Yes. Just go to _Admin_ &rArr; _Users_.

### Does Lychee use ImageMagick?

Yes. Lychee uses ImageMagick when available.

### How to change the title of the site?

Go to the advanced Settings menu and change the value of `site_title`.

### How to reset username and password?

Via SSH, use the command `php artisan lychee:update_user <username> <password>` to set a new password for an existing user.
To create a new admin account instead, use `php artisan lychee:create_user <username> <password> --may-administrate`.
The former `lychee:reset_admin` command is deprecated and no longer does anything.

### How to hide smart albums?

Go into your _Settings_, open the _"Smart Albums"_ section and disable the smart albums you do not want (`enable_unsorted`, `enable_highlighted`, `enable_recent`, `enable_on_this_day`, `enable_untagged`, ...). See [Smart Albums](/docs/features/smart-albums/) for the full list.

### How to disable the 'zoom' animation while browsing pictures?

Add the following custom CSS to your `user.css` or via the settings menu:
```css
#imageview #image {
  transition: none !important;
  animation-name: none !important;
  animation-duration: 0 !important;
}
```

### How to use a custom font on the landing page?

In order to use a specific font on the landing page which does not rely on some font provided by the client-side browser, you have two options:

1. self-host the necessary set of font files as part of your Lychee installation
2. use an external font-hosting service such as Google Fonts

Both options require to tweak the custom `user.css` via the settings menu.

#### Option 1: Self-hosted font files

Let's assume that your favorite font is called `My Font`. You need a set of the font files in WOFF2 format with one font file per used font weight and style. The landing page uses 5 different font weights (200 = thin, 300 = light, 400 = normal, 500 = thick, 700 = bold) all in normal (i.e. upright) style.

The necessary CSS consists of two parts: firstly, the font face and its different weights are declared via the `@font-face`-directive; secondly, the declared font needs to be used by the styles for the page. A template CSS code for `user.css` looks like this.

```css
@font-face {
    font-family: "My Font";
    font-style: normal;
    font-weight: 200;
    src: local(""), url("<font URL for weight 200>") format("woff2");
}
@font-face {
    font-family: "My Font";
    font-style: normal;
    font-weight: 300;
    src: local(""), url("<font URL for weight 300>") format("woff2");
}
@font-face {
    font-family: "My Font";
    font-style: normal;
    font-weight: 400;
    src: local(""), url("<font URL for weight 400>") format("woff2");
}
@font-face {
    font-family: "My Font";
    font-style: normal;
    font-weight: 500;
    src: local(""), url("<font URL for weight 500>") format("woff2");
}
@font-face {
    font-family: "My Font";
    font-style: normal;
    font-weight: 700;
    src: local(""), url("<font URL for weight 700>") format("woff2");
}

#logo h1 span,
#logo h1,
#intro,
.menu .menu-item {
    font-family: "My Font", sans-serif !important;
}
```

#### Option 2: Using an external font-hosting service

If you want to use an external font-hosting service, replace the `@font-face` blocks of the template above with an `@import`-directive which points to the externally hosted font. The name of the font-family must be replaced by the font name as documented by the external font-service.
For example, let's assume you want use Google's Nunito font. Then the CSS has to look like

```css
@import url("https://fonts.googleapis.com/css?family=Nunito:200,300,400,500,700");
#logo h1 span,
#logo h1,
#intro,
.menu .menu-item {
    font-family: "Nunito", sans-serif !important;
}
```

You also have to change the CSP (Content Security Policy) to allow loading fonts from the external server.
For the font files, set the following in your `.env`:

```ini
SECURITY_HEADER_CSP_FONT_SRC=https://fonts.gstatic.com
```

The stylesheet has no such variable: edit the existing `style-src` entry of the `csp` array in `config/secure-headers.php` so that it reads:

```php
		'style-src' => [
			'self' => true,
			'unsafe-inline' => true, // We need this one due to direct styles (not just style classes) applied by JavaScript
			'allow' => [
				'https://fonts.googleapis.com',
			],
		],
```

Change the URLs `https://fonts.googleapis.com` and `https://fonts.gstatic.com` to match your provider's URLs.

### How to add custom scripts?

Edit the `custom.js` file in `/path/to/lychee/public/dist/` or use the _"Custom CSS & Js"_ section in _Settings_.

### How is the upload folder protected?

There are now two possibilities:

- Use signed URLs to access the photos and avoid hot-linking, via the [`temporary_image_link_enabled`](/docs/getting-started/settings/#temporary_image_link_enabled) setting.
- Use AES encrypted URLs, via the [`secure_image_link_enabled`](/docs/getting-started/settings/#secure_image_link_enabled) setting (only available for SE users).

### My login is timing out after two hours, how can this be changed?

You can edit your `.env` and modify the `SESSION_LIFETIME=120` part (in minutes).

### How can I see the correct client IP address when running Lychee behind Cloudflare?

Set `TRUSTED_PROXIES` in your `.env` to the IP ranges of Cloudflare (comma separated), or to `*` to trust any proxy in front of Lychee. The value is read by [config/trustedproxy.php](https://github.com/LycheeOrg/Lychee/blob/master/config/trustedproxy.php).

### Can I set up Lychee to watch a folder for new images and automatically add them to albums?

Lychee can import photos from the command line using `php artisan lychee:sync /path/to/import`. Folders in this path will be converted to albums, and subfolders as subalbums using `php artisan lychee:sync /path/to/import --album_id="album ID"`.



This command can be scheduled using `cron` or a systemd timer.
```bash
man crontab
man systemd.timer
```


### Special right-click menu doesn't appear for new users?

For example:  
![](/docs/img/special-right-click-missing.png)

No this is normal. This user does not have the ownership of that Album, so the right click is not available. You can see _sharing_ as a _read_ permission.
