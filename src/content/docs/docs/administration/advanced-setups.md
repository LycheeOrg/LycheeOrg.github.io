---
title: "Advanced Setups"
description: "Advanced deployment scenarios including S3, subpath hosting, and third-party distributions."
sidebar:
  order: 6
---

In this page we describe additional ways to install and potentially to develop on Lychee.

## Separating Data from the Code

As described in issue #486, LudovicRousseau proposes a solution to separate your photos from the Lychee code.

He splits Lychee itself and the pictures into 2 directories:
- `Lychee` with the code of Lychee
- `Lychee-data` containing:
```
Lychee-data/
└── public
    ├── dist
    │   ├── fonts
    │   └── resources
    └── uploads
        ├── big
        ├── import
        ├── medium
        ├── raw
        ├── small
        └── thumb
```
- his `Lychee/.env` contains:
```ini
LYCHEE_DIST="/var/www/Lychee-data/public/dist/"
LYCHEE_UPLOADS="/var/www/Lychee-data/public/uploads/"
```

:::note
Note that the **path needs to be absolute**.
:::



When a new version of Lychee is available, download its `Lychee.zip` next to the `Lychee` directory and run the following script there. It is adapted from [the script of LudovicRousseau](https://github.com/LycheeOrg/Lychee/discussions/5235).

The script keeps the previous version as `Lychee.old`, and stops when a `Lychee.old` is already there, so that it never deletes a backup: remove it yourself once you have checked that the new version works.

```bash
#!/bin/bash

set -e

# never overwrite an earlier backup
if [ -e Lychee.old ]
then
	echo "Lychee.old already exists. After an upgrade that worked, remove it." >&2
	echo "After an upgrade that failed, it holds your installation: put it back as Lychee." >&2
	exit 1
fi
if [ ! -f Lychee/.env ] || [ ! -f Lychee.zip ]
then
	echo "Lychee/.env or Lychee.zip is missing." >&2
	exit 1
fi

# keep the current version as a backup
mv Lychee Lychee.old
unzip Lychee.zip

# configuration
cp Lychee.old/.env Lychee

# database, when it is the SQLite file inside the code
if [ -s Lychee.old/database/database.sqlite ]
then
	cp -p Lychee.old/database/database.sqlite* Lychee/database
fi

# images, unless LYCHEE_UPLOADS keeps them outside of the code
if ! grep -q '^LYCHEE_UPLOADS=' Lychee/.env
then
	mv Lychee/public/uploads Lychee/public/uploads.old
	mv Lychee.old/public/uploads Lychee/public
fi

# the web server reads everything...
sudo chgrp -R www-data Lychee
chmod 640 Lychee/.env

# ...and only writes there
dirs="bootstrap/cache \
	database \
	database/database.sqlite \
	public/dist \
	public/dist/user.css \
	public/img \
	public/sym \
	public/uploads \
	public/uploads/import \
	storage \
	storage/app \
	storage/app/public \
	storage/bootstrap \
	storage/bootstrap/cache \
	storage/debugbar \
	storage/framework \
	storage/framework/cache \
	storage/framework/cache/data \
	storage/framework/sessions \
	storage/framework/testing \
	storage/framework/views \
	storage/logs \
	storage/tmp \
	storage/tmp/extract \
	storage/tmp/jobs \
	storage/tmp/uploads"

for d in $dirs
do
	echo "$d"
	chmod g+w "Lychee/$d"
done

# upgrade, keeping the existing APP_KEY
cd Lychee
php artisan key:generate --no-override
php artisan migrate
```

The hierarchy `Lychee-data/public/` is writeable by the group `www-data` so that apache process can modify the files.

In `Lychee`, apache only gets write access to the directories listed in the script (caches, logs, temporary files...). The rest of the code and the `.env` file are read only for apache.


## Other means of distributions

In this section we present few out-of-the-box solutions providing Lychee.

:::note
Please note that we, at LycheeOrg, do not endorse any of the following solutions.
:::

We give the reader a link to their websites as they provide our software.
**You are free to use their installation, however we will not be providing you support with their solution**.

### With Linuxserver.io (Free)

Linuxserver.io is a group of like minded enthusiasts from across the world who build and maintain the largest collection of Docker images on the web,
and at our core are the principles behind Free and Open Source Software.
Their primary goal is to provide easy-to-use and streamlined Docker images with clear and concise documentation.

You can find the corresponding Lychee image [here](https://fleet.linuxserver.io/image?name=linuxserver/lychee).

The image does not run a queue worker: see [adding a queue worker](#adding-a-queue-worker-to-a-third-party-distribution).

### With Yunohost (Free)

[Yunohost](https://yunohost.org/) is a simple operating system for self-hosting your applications.
[Lychee is available from their app store](https://apps.yunohost.org/app/lychee) and can be installed by clicking [this installation link](https://install-app.yunohost.org/?app=lychee).
You can find the source code of the app under <https://github.com/YunoHost-Apps/lychee_ynh>.

### With Proxmox VE Helper-Scripts (Free)

The [Proxmox VE Helper-Scripts](https://community-scripts.org/scripts/lychee) install Lychee in an LXC container of your Proxmox host, with PostgreSQL, PHP-FPM and Caddy.

The container does not run a queue worker: see [adding a queue worker](#adding-a-queue-worker-to-a-third-party-distribution).

### With Cloudron (Paid)

Cloudron is a complete solution for running apps on your server and keeping them up-to-date and secure.

[![Install](/docs/img/deploy/cloudron.svg)](https://cloudron.io/store/com.electerious.lychee.cloudronapp.html)

The source code for the package can be found [here](https://git.cloudron.io/cloudron/lychee-app).

See their pricing [here](https://cloudron.io/pricing.html).

### With alwaysdata (Paid)

alwaysdata.com is a modern hosting platform allowing you to host all your services in one place: files, emails, sites, media, databases, workers, etc.

You can use their Marketplace to [install Lychee](https://www.alwaysdata.com/en/marketplace/lychee/) and have your own instance available (with HTTPS) within a minute!

See their pricing [here](https://www.alwaysdata.com/en/).

### With Kubernetes (Free)

You can use a Community maintained Helmchart to deploy Lychee into your Kubernetes Cluster.

Have a look at the [Repository](https://github.com/breuerfelix/lychee-helmchart) for installation instructions.

Feel free to open an [Issue](https://github.com/breuerfelix/lychee-helmchart/issues) if you need help.

### With Portainer on Synology (Free~ish)

[Marius Bogdan Lixandru](https://mariushosting.com/author/marius/) made a great post of how to set up your Lychee installation on your Synology NAS with Portainer. Read at it [here](https://mariushosting.com/how-to-install-lychee-on-your-synology-nas/).

### With Zenith (Paid)

Zenith provides one-click managed hosting for open-source apps, so you can bring up a fully managed Lychee instance in minutes without any server setup.

[![Deploy with Zenith](/docs/img/deploy/zenith.svg)](https://zenith.hosting/host/lychee)

You can find their Lychee offering [here](https://zenith.hosting/host/lychee).

### With Pethost (Paid)

Pethost runs Lychee from a one-click template on a server of your own plan, with MariaDB and the uploads in volumes, backed up nightly when the machine's backups are on.

[![Deploy on Pethost](/docs/img/deploy/pethost.svg)](https://pethost.dev/templates/lychee/)

You can find the template [here](https://pethost.dev/templates/lychee/).

### With Weeny.Cloud (Paid)

Deploy Lychee with MariaDB and persistent uploads on your own VM. Set up the gallery owner over private HTTPS.

[![Deploy on Weeny.Cloud](/docs/img/deploy/weeny-cloud.svg)](https://weeny.cloud/deploy/lychee)

### With Hostim (Paid)

Hostim runs the official Lychee image from a one-click template, with a managed MySQL database, the uploads and app storage on volumes, HTTPS on a free subdomain, and the admin account created at the first start.

[![Deploy on Hostim](/docs/img/deploy/hostim.svg)](https://console.hostim.dev/dashboard?preview=1&modal=1&template=lychee)

You can find the guide [here](https://hostim.dev/docs/templates/lychee/).

### With Simafri (Paid)

Simafri runs managed VPS that you keep root access to, and publishes a tested guide to install Lychee on them with the official Docker image, MariaDB, a queue worker and Caddy for HTTPS.

[![Self-host on Simafri](/docs/img/deploy/simafri.svg)](https://www.simafri.com/en/guides/self-host-lychee/)

You can find the guide [here](https://www.simafri.com/en/guides/self-host-lychee/).

### With Selfhost.dev (Paid)

Deploy your own Lychee photo gallery in one click on a dedicated cloud server. Selfhost.dev automatically configures the official Lychee image, MariaDB, persistent photo storage and HTTPS, with your admin account ready when the gallery starts.

Get full root access, complete control over your photos and predictable pay-as-you-go pricing, without the hassle of setting up and configuring a server yourself.

[![Deploy on Selfhost.dev](/docs/img/deploy/selfhost-dev.svg)](https://selfhost.dev/deploy/lychee/?utm_source=lychee&utm_medium=docs&utm_campaign=oss_partnerships)

You can find the template [here](https://selfhost.dev/deploy/lychee/?utm_source=lychee&utm_medium=docs&utm_campaign=oss_partnerships).

## Adding a queue worker to a third-party distribution

By default, `QUEUE_CONNECTION=sync`: Lychee processes its jobs (photos, imports...) within the web request. A large import from the server then runs into the time limit of PHP or of the web server, and is cut short: the import dialog keeps spinning, the browser gets an error 500 (`FatalError`), jobs stay *Ready* or *Started* in **Admin → Jobs**, and the Diagnostics page may report a photo without original.

With `QUEUE_CONNECTION=database`, the request only queues the jobs, and a queue worker processes them in the background. The LycheeOrg Docker images have a [worker mode](/docs/getting-started/docker/#worker-mode-for-horizontal-scaling-recommended) for this. The Linuxserver.io image and the Proxmox VE Helper-Scripts container do not: run the worker yourself, as below.

Once the worker runs, start the import from the server again with *skip duplicates* on: the photos already imported are skipped. The import dialog now returns at once; follow the progress in **Admin → Jobs**.

You can also import from the command line with [`php artisan lychee:sync`](/docs/faq/general/#how-do-i-import-a-lot-of-photos-at-once): there is no web request, hence no time limit.

:::note
The worker must process the `low` queue, after `high` and `default`: album statistics, covers and sizes are computed by jobs on that queue.
:::

### With Linuxserver.io

The image starts the scripts of `/custom-services.d` as [custom services](https://docs.linuxserver.io/general/container-customization/#custom-services), after its own services, and restarts them when they stop.

Create the file `lychee-worker` in a folder of the host, for example `/path/to/lychee/custom-services.d/lychee-worker`:

```bash
#!/usr/bin/with-contenv bash
# shellcheck shell=bash

cd /app/www || exit 1
exec s6-setuidgid abc php artisan queue:work \
	--queue=high,default,low \
	--tries=3 \
	--timeout=3600 \
	--sleep=3 \
	--max-time=3600
```

The file must be owned by root and writable by root only:

```bash
sudo chown root:root /path/to/lychee/custom-services.d/lychee-worker
sudo chmod 755 /path/to/lychee/custom-services.d/lychee-worker
```

Mount the folder at `/custom-services.d`, and set the queue and the cache to `database` (so that the web server and the worker share the same cache):

```yaml
services:
  lychee:
    image: lscr.io/linuxserver/lychee:latest
    environment:
      # DB_CONNECTION, DB_HOST... as before
      - QUEUE_CONNECTION=database
      - CACHE_STORE=database
    volumes:
      - /path/to/lychee/config:/config
      - /path/to/pictures:/pictures
      - /path/to/lychee/custom-services.d:/custom-services.d:ro
```

You can set `QUEUE_CONNECTION` and `CACHE_STORE` in `/config/.env` instead. Recreate the container with `docker compose up -d`: the output of the worker shows in the logs of the container (`docker compose logs -f lychee`).

### With Proxmox VE Helper-Scripts

The script installs Lychee in `/opt/lychee` of the LXC container, served by PHP-FPM as `www-data`. Run the worker as a systemd service of the container.

In `/opt/lychee/.env`, set the queue and the cache to `database` (so that the web server and the worker share the same cache):

```ini
QUEUE_CONNECTION=database
CACHE_STORE=database
```

Create `/etc/systemd/system/lychee-worker.service`:

```ini
[Unit]
Description=Lychee queue worker
After=network.target postgresql.service

[Service]
User=www-data
WorkingDirectory=/opt/lychee
ExecStart=/usr/bin/php artisan queue:work --queue=high,default,low --tries=3 --timeout=3600 --sleep=3 --max-time=3600
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

Then start it, now and at every boot, and follow its output:

```bash
systemctl daemon-reload
systemctl enable --now lychee-worker
journalctl -u lychee-worker -f
```

The `update` command of the container replaces the code of Lychee but does not stop the worker: run `systemctl stop lychee-worker` before updating, and `systemctl start lychee-worker` after.

## Implementing Object Storage 

An S3-compatible object storage solution is designed to store, manage, and access unstructured data in the cloud. 

Under Object Storage, files (also called objects) are stored in flat data structures (referred to as buckets) alongside their own rich metadata.

Due to the nature of Object Storage, it does not require the use of a Compute Instance. Instead, Object Storage gives each object a unique URL with which you can access the data.

:::note
Lychee can also store your photos directly in an S3-compatible bucket, without mounting it: set `S3_ENABLED=true` and the `AWS_*` variables, see [Configuration](/docs/getting-started/configuration/). The guide below takes another approach and mounts the bucket as a file system with s3fs.
:::

### Limitations
- Upload file size limit: 5 GB
- All recursive tasks including (search, find, ls, etc.) have poor performance due to network latency

### S3 Object Storage Setup

The instructions in this guide are based on CentOS/Fedora/RHEL family, but it is easy to replicate the commands into any other distro.


**Install s3fs FUSE-base file system**

s3fs allows Linux and other OS's to mount an S3 bucket via FUSE (Filesystem in Userspace).

s3fs makes you operate files and directories in S3 bucket like a local file system.

[s3fs-fuse - Instructions from developer](https://github.com/s3fs-fuse/s3fs-fuse)

```bash
sudo dnf install s3fs-fuse
sudo echo ACCESS_KEY_ID:SECRET_ACCESS_KEY > /etc/passwd-s3fs
sudo chmod 600 /etc/passwd-s3fs
```

**Configure SELinux to allow access to the new filesystem**

```bash
setsebool -P httpd_use_fusefs 1
```

**Setup a permanent mounting point**

Create S3 Object mount point:

```bash
sudo mkdir /mnt/bucket
```

Edit fstab to create a new mount on boot:  
Add the following line to: `/etc/fstab`
```bash
<bucket> /mnt/bucket fuse.s3fs _netdev, allow_other, enable_noobj_cache, url=<s3_endpoint>, use_cache="", passwd_file=/etc/passwd-s3fs, mp_umask=0002 0 0
```

Example:

- <bucket>                        mybucket (name used in your cloud provider)
- <s3_endpoint>                   https://eu-central-1.linodeobjects.com

Parameters are explained below:

- `allow_other`                     Allow other users to access the bucket
- `mp_umask`                        Mask permissions for mount point
- `enable_noobj_cache`              Performance improvement - Enable when bucket is exclusively used by s3fs
- `use_cache=""`                    Disabled
- `use_cache=/var/cache/s3fs`       Enabled (to be used with care, because the cache can grow out of control. Also, I haven't noticed much difference using it)
	

Reboot your server to confirm S3 Object Storage is mounted correctly.  
Create Lychee's mount point:
```bash
sudo mkdir /mnt/bucket/uploads
```

### Create and run Lychee container
From now on, Lychee will see the Object Storage mount transparently like any other mount.  
The container's volume `/app/public/uploads` needs to point to the new created mount:

```bash
sudo podman run --rm -d --name myphotos -v /mnt/bucket/uploads:/app/public/uploads -e PUID=33 -e PGID=1000 ... docker.io/lycheeorg/lychee
```

### Configure Diagnostics
To avoid latency when clicking Diagnostics, keep the `disable_recursive_permission_check` setting enabled (this is the default): the Diagnostics page then does not check the permissions of every sub-directory. Otherwise, depending on the number of photos in your gallery, this task can take hours.

The `php artisan lychee:diagnostics` command can also skip the whole permission check:

```bash
SKIP_DIAGNOSTICS_CHECKS=BasicPermissionCheck
```

Note that `SKIP_DIAGNOSTICS_CHECKS` is only read by the command line (where `--skip=BasicPermissionCheck` does the same), not by the Diagnostics page of the web interface.

### Limitations to be considered
As explained before, recursive tasks are penalised in Object Storage, so if you have an existing bucket and the container runs for the first time, it will take long time to review and set the permissions in your mount. Depending on the number of photos, it can take several hours.
You can skip this step by setting `SKIP_PERMISSIONS_CHECKS=yes` on the container; the files in the bucket must then already be readable and writable by the container user.

## Hosting Lychee in a subpath with Apache

To serve Lychee in a subpath, e.g. `https://my.url/photos/`, we can use Apaches's [Alias](https://httpd.apache.org/docs/2.4/mod/mod_alias.html#alias)-directive.

In this example we assume the web root to be located at `/var/www/html`, the web user and group to be `www-data`, and install [from the master branch](/docs/getting-started/manual-installation/#from-source).

Before getting started, make sure your system qualifies the [Server Requirements](/docs/getting-started/manual-installation/#server-requirements). 

### Setup Lychee

Clone the repository to outside the web root, e.g. `/var/www/Lychee`:

```bash
sudo git clone https://www.github.com/LycheeOrg/Lychee /var/www/Lychee
```

Set the file ownership and permissions:

```bash
sudo chown -R www-data:www-data /var/www/Lychee
sudo chmod -R 2775 /var/www/Lychee
```

Install composer in `/var/www/Lychee` as instructed in [here](https://getcomposer.org/download/).
Then, from `/var/www/Lychee`, install the project dependencies:

```bash
sudo -u www-data php composer.phar install --no-dev
```

Then build the front-end (this requires [npm](https://nodejs.org/)):

```bash
sudo -u www-data npm ci
sudo -u www-data npx vp build
sudo -u www-data npx vp build --config vite.embed.config.ts
```

### Setup Apache

Link `https://my.url/photos/` to `/var/www/Lychee/public` by adding the following to your Apache configuration for Aliases.
In Apache 2.4 running on Debian, the correct configuration file is `/etc/apache2/mods-available/alias.conf`.

```apache
Alias /photos /var/www/Lychee/public

<Directory /var/www/Lychee/public>
   Options FollowSymLinks
   AllowOverride All
   Require all granted
</Directory>
```

Finally, restart Apache:

```bash
sudo service apache2 restart
```

### Configure Lychee

At this point, you should be able to go to `https://my.url/photos/` and run the web installer.
During the installation procedure, on top of adding the database credentials to match your setup, set your `APP_URL` to the host and `APP_DIR` to the served subdirectory:

```bash
APP_URL=https://my.url
APP_DIR=/photos
```

Do not put the subdirectory in `APP_URL`: the Diagnostics page reports this as an error.

Done!
