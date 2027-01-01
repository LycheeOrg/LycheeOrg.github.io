---
title: "Upgrading to version 8"
description: "How to upgrade an existing Lychee installation to version 8, what changes, and how to go back to the version 7 interface."
sidebar:
  order: 4
  badge:
    text: v8
    variant: note
---

Version 8 brings a new interface, a faster way of loading albums and photos, and many new features. This page explains how to upgrade, what changes, and how to [go back to the version 7 interface](#going-back-to-version-7) if something keeps you from using the new one.

What is new, in two minutes:

<video controls playsinline preload="none" width="1920" height="1080" poster="/img/video/v8.webp" aria-label="What is new in Lychee 8">
  <source src="/videos/v8-landscape.mp4" type="video/mp4" />
</video>

## Before you start

- **Back up your database and your `.env` file**, as before any update.
- **Check the requirements**: they are the same as for version 7, PHP 8.4 or later and the same PHP extensions.

## Upgrade

### With Docker, from version 7

Only the image changes. If your `docker-compose.yml` names a version, change the tag:

```diff
-    image: lycheeorg/lychee:v7.13.2
+    image: lycheeorg/lychee:v8.0.0
```

Then fetch the new image and restart:

```bash
docker compose down
docker compose pull
docker compose up -d
```

With the `latest` tag there is nothing to edit: run the same three commands. If you follow the `v7` tag, change it to `v8`. The database migrations are applied automatically. See [Updating Lychee](/docs/administration/update/#using-docker-compose) for more details.

### With Docker, from version 6 or earlier

You do not need to install version 7 first: go straight to the version 8 image.

Version 8 uses the Docker setup that came with version 7, so your `docker-compose.yml` needs the same changes as for an upgrade to version 7, mainly the paths of the volumes: follow [Upgrading to version 7](/docs/administration/upgrade/), with a version 8 image tag. Nothing else is specific to version 8.

### Manual installation

Follow [Updating Lychee](/docs/administration/update/), with the release archive or with Git.

## What changes

Version 7 and version 8 side by side:

<video controls playsinline preload="none" width="1920" height="1080" poster="/img/video/compare.webp" aria-label="Lychee 7 and Lychee 8 compared">
  <source src="/videos/compare-landscape.mp4" type="video/mp4" />
</video>

### The interface

Every page of Lychee has been rebuilt on a new set of components. The URLs stay the same, so your links and bookmarks keep working.

Albums and photos are no longer loaded page by page: the gallery uses virtual scrolling and loads them as you scroll, which is much faster on large albums.

### New features

Version 8 adds, among others:

- [Facial recognition](/docs/features/facial-recognition/) and person albums.
- [Content Credentials](/docs/features/content-credentials/) (C2PA): who signed a photo, and whether AI was used.
- A date scrubber to jump through long albums and the timeline.
- A 360° panorama viewer, and pan & zoom in the photo view.
- Clock and information overlays in [Frame](/docs/features/frame/) mode.
- A map as album header, and several GPX tracks per album.
- Tags on albums.
- Reverse geocoding with your own [local service](/docs/getting-started/configuration/#local-reverse-geo-decoding), instead of the public one.
- A Model Context Protocol (MCP) server, so AI assistants can browse your library with a user's API token. It is off by default: see `MCP_ENABLED` in the [feature flags](/docs/getting-started/configuration/#feature-flags).

Some new features require the [Supporter Edition](/get-supporter-edition/): [sensitive content detection](/docs/se/nsfw-classification/), birthdates and ages of people, extra landing page layouts, automatic resizing of originals, and [photo versions](/docs/se/photo-versions/). The Pro edition adds culling with pick, reject and colour labels, [comments](/docs/se/comments/) on albums and photos, and sign-in by magic link. The [edition comparison](/get-supporter-edition/) lists every v8 feature.

### Image links

On version 8, a visitor who is not allowed to see the full-size photo never receives the real path of its files: the image URLs they get are encrypted. [AES-secured links](/docs/se/aes-links/) are also available to everyone, not only to Supporter Edition users.

Temporary image links now carry a code instead of a signature, so the same link works in RSS readers, embedded albums, link previews and e-mails.

:::caution
Temporary image links handed out by version 7 stop working after the upgrade. They expire after a day by default anyway, and Lychee creates new ones as soon as the photos are viewed again.
:::

:::tip[Running your own web server?]
Version 8 serves more images through Lychee itself. If you use nginx, enable [X-Accel-Redirect](/docs/getting-started/docker/#serving-protected-files-x-accel-redirect) so that nginx sends the files and PHP is free again right away. The official Docker images already do this.
:::

### Custom CSS and JavaScript

Your custom CSS and JavaScript (in the settings) are still loaded. However, the HTML structure and the class names of the interface have changed, so rules written for version 7 will probably no longer match. Check them after the upgrade and update them if needed.

### API

Version 8 uses new `/api/v3/...` endpoints, for example to list albums, search, or show the map. The existing `/api/v2/...` endpoints keep working, so your scripts and integrations are not affected.

## Optional services

Some v8 features rely on separate services that run next to Lychee:

- [Facial recognition](/docs/features/facial-recognition/)
- [Sensitive content (NSFW) detection](/docs/se/nsfw-classification/) (Supporter Edition)
- [Local reverse geocoding](/docs/getting-started/configuration/#local-reverse-geo-decoding)

These features are turned off by default; each page explains how to enable it. The official `docker-compose.yaml` already contains the three services: see [Additional services in the official template](/docs/getting-started/docker/#additional-services-in-the-official-template) to start them.

## Going back to version 7

Lychee 8 still ships the version 7 interface. To serve it again, add this line to your `.env` file:

```ini
V8_ENABLED=false
```

Then apply it:

- **Docker**: recreate the containers, as they only read the configuration when they start.

  ```bash
  docker compose up -d --force-recreate
  ```

  If you set your variables in `docker-compose.yaml` instead of `.env`, add `V8_ENABLED: "false"` to the shared `x-common-env` block, so that the worker gets it too.

- **Manual installation**: clear the configuration cache (run `php artisan config:cache` again afterwards if you normally cache it), then restart the queue worker if you run one.

  ```bash
  php artisan config:clear
  php artisan queue:restart
  ```

Both interfaces use the same database and the same files, so nothing is converted: your photos, albums, users and settings are unchanged. Data created by v8-only features, such as recognised faces, stays in the database and comes back when you remove the line and return to version 8.

:::caution[Temporary]
Going back is only possible until version 7 is retired: the `V8_ENABLED` setting will then be removed. If something keeps you on version 7, please [let us know](https://github.com/LycheeOrg/Lychee/discussions) so we can fix it before then.
:::
