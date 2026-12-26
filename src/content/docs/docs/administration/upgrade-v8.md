---
title: "Upgrading to version 8"
description: "How to switch an existing Lychee installation to version 8, what changes, and how to go back."
sidebar:
  order: 4
  badge:
    text: v8
    variant: note
---

Version 8 brings a new interface, a faster way of loading albums and photos, and many new features. Both interfaces ship in every Lychee release since **7.13.0**, and a single setting, `V8_ENABLED`, chooses which one your gallery serves:

- **In Lychee 7.13.x**, version 8 was a release candidate: it is off by default there, and you turn it on with `V8_ENABLED=true`.
- **Since version 8.0.0**, `V8_ENABLED` is `true` by default: updating is enough, there is nothing to turn on. You can still go back to version 7 with `V8_ENABLED=false` for a while.
- **When version 7 is retired**, the setting is removed and version 8 is the only interface.

Both versions use the same database and the same files. Switching does not convert anything, so you can go back to version 7 at any time while it is still available.

:::note[Found a problem?]
If something does not work as expected in version 8, please report it on [GitHub Discussions](https://github.com/LycheeOrg/Lychee/discussions) and tag your post with `[v8]`.
:::

## Before you start

- **Update to Lychee 7.13.0 or later.** Follow the [update guide](/docs/administration/update/) first. Earlier releases need different switches and lack many v8 fixes.
- **Back up your database and your `.env` file.** Enabling v8 does not touch your data, but a backup is always a good idea before trying something new.
- **Remove the old preview switches.** If you tried the v8 preview with Lychee 7.10 to 7.12, delete `NUXT_UI_ENABLED` and `STRUCT_OF_ARRAY_ENABLED` from your configuration. They no longer exist: `V8_ENABLED` now does everything.

The requirements are the same as for version 7: PHP 8.4 or later and the same PHP extensions.

## Enable version 8

Since version 8.0.0, version 8 is enabled by default: follow the [update guide](/docs/administration/update/) and skip this section, unless you had set `V8_ENABLED=false` yourself (remove that line).

On Lychee 7.13.x, where version 8 is off by default, turn it on as follows.

### Docker

1. Add the following line to your `.env` file:

   ```ini
   V8_ENABLED=true
   ```

   In the official `docker-compose.yaml`, both the `lychee_api` and the `lychee_worker` services read this file, so they both get the setting. If you set your variables in `docker-compose.yaml` instead, add `V8_ENABLED: "true"` to the shared `x-common-env` block, not only to the web service: the worker needs it too.

2. Recreate the containers so they pick up the new setting:

   ```bash
   docker compose up -d --force-recreate
   ```

   The containers cache the configuration when they start, so editing `.env` alone has no effect until they are recreated.

### Manual installation

1. Add `V8_ENABLED=true` to the `.env` file at the root of your Lychee folder.
2. Clear the configuration cache:

   ```bash
   php artisan config:clear
   ```

   If you normally cache your configuration, run `php artisan config:cache` again afterwards.
3. If you run a queue worker, restart it so it reads the new setting:

   ```bash
   php artisan queue:restart
   ```

Then reload your gallery in the browser. You should see the new interface.

## What changes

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

Once v8 is enabled, the settings page also shows the settings of these new features.

### Image links

On version 8, a visitor who is not allowed to see the full-size photo never receives the real path of its files: the image URLs they get are encrypted. [AES-secured links](/docs/se/aes-links/) are also available to everyone, not only to Supporter Edition users.

Temporary image links now carry a code instead of a signature, so the same link works in RSS readers, embedded albums, link previews and e-mails.

:::caution
Temporary image links handed out by version 7 stop working once you switch. They expire after a day by default anyway, and Lychee creates new ones as soon as the photos are viewed again.
:::

:::tip[Running your own web server?]
Version 8 serves more images through Lychee itself. If you use nginx, enable [X-Accel-Redirect](/docs/getting-started/docker/#serving-protected-files-x-accel-redirect) so that nginx sends the files and PHP is free again right away. The official Docker images already do this.
:::

### Custom CSS and JavaScript

Your custom CSS and JavaScript (in the settings) are still loaded. However, the HTML structure and the class names of the interface have changed, so rules written for version 7 will probably no longer match. Check them after switching and update them if needed.

### API

Version 8 uses new `/api/v3/...` endpoints, for example to list albums, search, or show the map. Most of them only answer when v8 is enabled. The existing `/api/v2/...` endpoints keep working, so your scripts and integrations are not affected.

## Optional services

Some v8 features rely on separate services that run next to Lychee:

- [Facial recognition](/docs/features/facial-recognition/)
- [Sensitive content (NSFW) detection](/docs/se/nsfw-classification/) (Supporter Edition)
- [Local reverse geocoding](/docs/getting-started/configuration/#local-reverse-geo-decoding)

These features are turned off by default; each page explains how to enable it. The official `docker-compose.yaml` already contains the three services: see [Additional services in the official template](/docs/getting-started/docker/#additional-services-in-the-official-template) to start them.

## Going back to version 7

Set `V8_ENABLED=false` and repeat the steps above: recreate the containers, or clear the configuration cache and restart the worker. Before version 8.0.0, removing the line has the same effect; from 8.0.0 on, you must set it to `false` explicitly.

Your photos, albums, users and settings are unchanged. Data created by v8-only features, such as recognised faces, stays in the database and comes back when you enable version 8 again.

:::caution[Temporary]
Going back is only possible until version 7 is retired: the `V8_ENABLED` setting will then be removed. If something keeps you on version 7, please [let us know](https://github.com/LycheeOrg/Lychee/discussions) so we can fix it before then.
:::
