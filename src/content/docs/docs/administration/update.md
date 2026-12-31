---
title: "Updating Lychee"
description: "How to update Lychee to the latest version."
sidebar:
  order: 3
---

The way you can update Lychee depends on how you did your installation:

* If you used Docker, go to [Using Docker compose](#using-docker-compose)
* If you used the release channel (downloading a zip file), go to [Update manually](#update-manually)
* If you installed via `git clone`, go to [Update using Git](#update-using-git)

- Your system must comply with the latest [system requirements](/docs/getting-started/installation/) of the latest version of Lychee.
- Ensure that you are using version 4 or later of Lychee. Updates from version 3 are more complex, see [Upgrading from Lychee v3 to v4](/docs/administration/upgrade/#upgrading-from-lychee-v3-to-v4).
- If you are moving a Docker installation from version 6 or earlier to version 7 or 8, your `docker-compose.yml` must be changed: see [Upgrading to version 7](/docs/administration/upgrade/). You can go straight to version 8: there is no need to install version 7 in between.
- From version 7 to version 8, a Docker installation only needs the new image tag: see [Upgrading to version 8](/docs/administration/upgrade-v8/).

Don't forget to take a look at the [Changelog](/docs/getting-started/releases/) to see what's new and to check for any actions that may be required.

:::note
Since version 7.11.0, Lychee no longer updates itself from the web interface: the online `git pull` / `composer` update and its settings (`allow_online_git_pull`, `apply_composer_update`) were removed. Updates are applied on the server, using one of the methods below.
If you enable the `check_for_updates` setting, the admin dashboard tells you when a newer version is available.
:::

## Using Docker compose

There are two cases. Either you are pinned to a release tag, _e.g._ v7.13.1 or you are using a rolling update tag.

:::tip
When using docker, a version rollback is difficult to apply: it requires to bash into the container to run the required migrate commands on the new version before dropping the tag to the previous value.
:::


#### With Rolling update tag

This procedure is for those following one of those tags:

- `latest` &mdash; the last official release
- `edge` or `master` &mdash; the last build from the `master` branch

Simply run the following.
```bash
docker compose down
docker compose pull
docker compose up -d
```

The database migrations will be applied automatically.

#### With version tag.

First edit your `docker-compose.yml` to point to the version you would like to migrate to.

```diff
-    image: lycheeorg/lychee:v7.13.0
+    image: lycheeorg/lychee:v7.13.1
```

Save and run the following.
```bash
docker compose down
docker compose pull
docker compose up -d
```

The migration will be applied automatically and you should be running the requested tagged version.

## Update manually

This update will be the one you have to use if you are following the Release channel.

1. Download the [newest Version](https://github.com/LycheeOrg/Lychee/releases)
2. Replace all existing files, excluding `public/uploads/`, `public/dist/user.css`, `public/dist/custom.js` and `.env` (and `database/database.sqlite` if using **SQLite** as your database)
3. Apply the database migration: open Lychee in your browser, you will be redirected to the `/migrate` page as long as the database is not up to date. Log in there with an admin account to apply the migration. Alternatively, run `php artisan migrate` from the Lychee folder.

Note: if using `rsync` to upload stuff to the web server, something like this might be used: 

```bash
rsync -vrtz --delete --chmod=Du=rwx,Dg=rx,Do=rx,Fu=rw,Fg=r,Fo=r --exclude=public/uploads/ --exclude=public/dist/user.css --exclude=public/dist/custom.js --exclude=.env --exclude=database/database.sqlite Lychee/ user@web.server.web:~/www/your_path_to/lychee/
```

## Update using Git

Fully updating Lychee with `git` is the easiest way:

```bash
# download the lastst files
git pull
# update composer dependencies
composer install --no-dev
# apply the database migration
php artisan migrate
# update Node.js dependencies
npm ci
# generate frontend assets
npx vp build
# generate the embed widget (for albums embedded in other websites)
npx vp build --config vite.embed.config.ts
```

If you have the `post-merge` hook set up the following is enough:
```bash
git pull
```

## Going back to an older version

Images uploaded from the settings (landing backgrounds, logos, watermarks) are stored in the `site/` folder of the uploads disk: `public/uploads/site/` (with Docker, `./lychee/uploads/site/`), or `site/` in your S3 bucket, inside the `AWS_ROOT` folder if you set one. The setting then holds a value such as `site:aB3dE6gH9jK2mN5pQ8sT1vW4.png`, which older versions do not understand:

- logos and backgrounds show as broken images, and an uploaded watermark is not applied;
- `lychee:ghostbuster` with deletion on removes the files in `site/`, since no photo uses them.

Before you go back to a version without uploads from the settings:

1. Copy the `site/` folder somewhere safe.
2. In the settings, replace or clear every value that starts with `site:`. Without the Supporter Edition the watermark values cannot be changed; leave them, the older version does not use them.
3. Go back to the older version.

:::caution
Clearing a value deletes its file: copy the `site/` folder first.
:::
