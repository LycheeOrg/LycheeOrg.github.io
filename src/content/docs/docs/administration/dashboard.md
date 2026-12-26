---
title: Admin Dashboard
description: The admin dashboard of Lychee, its overview and every tool it leads to, from Moderation and Bulk Album Edit to Maintenance, Jobs, Logs and Diagnostics.
sidebar:
  order: 1
---

Everything an admin manages starts from one page: open **Admin** in the left menu.

<a href="/docs/img/administration/dashboard.webp" title="Open the full-size screenshot"><img src="/docs/img/administration/dashboard.webp" alt="The Admin Dashboard: the Overview (188 photos, 17 albums, 3 users, 198.5 MB used, 0 queued jobs, 0 failed jobs in 24 hours, the last successful job), and the Tools in three groups: Admin, Monitoring and Extensions." width="1240" height="1080" loading="lazy" /></a>

## Overview

The number of photos, albums and users, the storage used, the jobs waiting in the queue, the jobs that failed in the last 24 hours, and when the last job succeeded. The figures are refreshed every five minutes; **Refresh** counts again now.

Two cards can appear above it:

- **Update Status**, when a newer version of Lychee is out (or your git checkout is behind). It needs **Automatically check for new updates** on in the Settings, which is off by default.
- **Security Advisories**, when a known vulnerability affects your version: each with its identifier, linked to its advisory, its severity score and a summary. Update as soon as you can. Admins also see this list once per session when they sign in, and in Diagnostics.

## Tools

| Group | Tool | What it is for |
|---|---|---|
| Admin | **Settings** | Every setting of Lychee. See [Settings](/docs/getting-started/settings/). |
| | **Users** | Create, edit and delete users. See [Users](/docs/usage/users/). |
| | **User Groups** <span class="se-tag">SE</span> | See [User Groups](/docs/se/user-groups/). |
| | **Bulk Album Edit** | Change many albums at once. See [below](#bulk-album-edit). |
| | **Sharing** | Every share of every album. See [Sharing](/docs/usage/sharing/#all-your-shares-on-one-page). |
| | **Moderation** | Photos held for review, and comments. See [Moderation](/docs/administration/moderation/). |
| | **Maintenance** | Repairs and catch-up tasks. See [below](#maintenance). |
| Monitoring | **Diagnostics** | The health of your installation. See [below](#diagnostics). |
| | **Show Job History** | The background jobs. See [below](#jobs). |
| | **Show Logs** | The log files. See [below](#logs). |
| Extensions | **Purchasables**, **Size Catalogue** <span class="pro-tag">Pro</span> | The [webshop](/docs/webshop/products/). |
| | **Messages** <span class="se-tag">SE</span> | The [contact form](/docs/se/contact-form/)'s inbox, with the number of unread messages. |
| | **Webhooks** | Calls to another service when photos are added, moved or deleted; shown when `WEBHOOK_ENABLED=true` is set in `.env`. |
| | **Face Quality Review** | Faces found by [facial recognition](/docs/features/facial-recognition/). |
| | **NSFW Detection & Moderation**, **NSFW findings** <span class="se-tag">SE</span> | [Sensitive content detection](/docs/se/nsfw-classification/). |
| | **Watermark Preview** <span class="se-tag">SE</span> | [Watermarking](/docs/se/watermarking/). |
| | **Landing Page** | The [landing page](/docs/se/landing-page/). |
| | **Gallery sizes** | Tile sizes and photo layouts, with a preview. See [Layouts & Gallery Sizes](/docs/features/layouts/#gallery-sizes). |

Tiles appear only for the features you use: the shop tiles once the shop is on, facial recognition and detection once their services are set up, and so on. Some pages need a large screen, and their tiles are greyed out on a phone.

At the bottom, **API Documentation** and **Changelog**.

:::tip[Prefer the left menu?]
Turn off **Use admin dashboard instead of links in Left menu** (**Settings → Basics**): the left menu then lists the admin pages under an **Admin** heading, instead of a single link to this page. The NSFW pages, Watermark Preview, Landing Page and Gallery sizes are only on the dashboard.
:::

## Bulk Album Edit

Change the settings of many albums at once, without opening each one. Admins only; the page needs a wide screen.

<a href="/docs/img/administration/bulk-album-edit.webp" title="Open the full-size screenshot"><img src="/docs/img/administration/bulk-album-edit.webp" alt="The Bulk Album Edit page: a search box, the selection buttons, and a table of every album in tree order with its owner, licence, visibility switches (sensitive, public, link, download, full photo, upload) and photo and album sorting." width="1440" height="700" loading="lazy" /></a>

:::caution
Changes on this page apply at once and cannot be undone.
:::

- **The table** lists every album (tag albums excepted) in tree order, sub-albums indented under their parents. Edit right in it: click a title to rename the album, flip a visibility switch (**Sensitive**, **Public**, **Link**, **Download**, **Full Photo**, **Upload** <span class="se-tag">SE</span>; the last four need the album to be public), or change the photo and album sorting. Each change is saved immediately. The arrow icon opens the album in a new tab.
- **Select** albums with their boxes, **Select all on this page**, or **Select all matching** a search (**Search by title...**), then:
  - **Edit Fields**: tick the fields to change and give their new value; only ticked fields change, and an empty value clears the field. Description, copyright, licence, photo layout, thumbnail aspect ratio, timelines, sorting, and the visibility switches.
  - **Set Owner**: gives the albums to another user. They move to the top level, and their sub-albums follow.
  - **Delete**: deletes the albums with all their photos, after you confirm.

## Maintenance

The **Maintenance** page lists the tasks that keep your installation in shape. A card appears only when it has something to do (except **Optimize Database**, **Flush Cache** and **Timeline Buckets**, always there). Each runs at the click of its button, without confirmation, on at most **Number of maintenance operations to execute.** items at a time (5000 by default): click again until the card goes away.

| Card | What it does |
|---|---|
| **Optimize Database** | Adds missing indexes and optimises the tables. |
| **Flush Cache** | Clears the cache of every user, for display problems after an update. |
| **Missing** medium, small, placeholder… | Generates the sizes of photos that lack them. |
| **Fixing Jobs History** | Marks jobs stuck as started or ready as failed. |
| **Tree statistics** | Problems in the album tree; **Fix tree** opens a page to repair them. |
| **File sizes missing** | Reads the file size of sizes that lack it. |
| **Album Precomputed Fields**, **Album Taken Date Ranges**, **Album Size Statistics**, **Timeline Buckets** | Recompute what Lychee stores about albums: covers, dates, sizes, timeline groups. Each card names the equivalent `php artisan` command. |
| **Flush Queue** | Deletes all pending jobs. Cannot be undone. |
| **XMP data** | Reads the Lightroom data of photos not yet checked and stores their edit. Colour labels are applied when `xmp_import_colour_label` is on; ratings and rejects only when `xmp_backfill_rating` is on (off by default). |
| **Content Credentials** | Checks the [Content Credentials](/docs/features/content-credentials/#photos-uploaded-before) of photos not yet checked, or tries failed ones again. |
| **Pending deletions** | Purges deleted photos waiting to be removed. |
| **Cleaning** tmp/extract, tmp/jobs, tmp/uploads | Empties the temporary folders. |
| **Statistics integrity Check** | Creates missing view counters, with [metrics](/docs/se/statistics/#engagement-metrics) on. |
| **Old Orders**, **Orders to fulfill** <span class="pro-tag">Pro</span> | See [Order Management](/docs/webshop/orders/#maintenance). |
| **Missing Palettes**, **Resize originals** <span class="se-tag">SE</span> | See [Uploads & Library](/docs/se/uploads/). |
| **Bulk NSFW Scan** <span class="se-tag">SE</span> | Scans every photo not yet scanned. |
| Face cards | Scan for faces, run clustering, and repair the face data: see [Facial Recognition](/docs/features/facial-recognition/). |

## Jobs

**Show Job History** lists the background jobs, newest first: their date, status (**Ready**, **Started**, **Success**, **Failure**, **Skipped**), user, and what they did, under a coloured bar of the statuses. While jobs run, the list refreshes every two seconds. It shows the last 1000 lines (**Display the last X most recent lines in Logs**).

## Logs

**Show Logs** opens the log viewer in a new tab: the log files Lychee writes (errors, warnings, sign-ins, jobs…). It is off unless `LOG_VIEWER_ENABLED=true` is set in `.env`.

## Diagnostics

**Diagnostics** checks your installation:

- **Self-diagnosis**: errors, warnings and hints, such as a missing PHP extension, wrong folder permissions, or a webshop without payment provider;
- **Info**: versions of Lychee and PHP, Docker or not, extensions;
- **Space**: the disk space used, on request (**Load space usage.**);
- **Configuration**: every setting and its value, secrets left out.

The copy button at the top copies the three text sections, to paste in a bug report or a support question (on HTTPS only).
