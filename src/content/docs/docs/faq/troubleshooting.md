---
title: "Troubleshooting FAQ"
description: "Solutions for common issues when running Lychee."
sidebar:
  order: 3
---

### Lychee is not working

If Lychee is not working properly, try to open `https://lychee.example.com/diagnostics`. This script will display all errors it can find.

Another way to see this screen is to use the command: `php artisan lychee:diagnostics`

### When I update my .env with Docker, the changes are not taken into account, what can I do?

The containers read and cache the configuration when they start. `docker compose restart` is not enough: recreate them, the web service and the worker alike:

```bash
docker compose up -d --force-recreate
```

On a manual installation, run `php artisan optimize:clear` after editing `.env`, and `php artisan queue:restart` if you run queue workers.

### My Docker container keeps restarting, what can I do?

If your Lychee Docker container is continuously restarting, the most common cause is a missing or improperly configured `APP_KEY`.

Verify that you have `APP_KEY` properly set in your `.env` file or `docker-compose.yml`. If the key is missing or invalid, you can generate a new one by running:

```bash
echo "APP_KEY=base64:$(openssl rand -base64 32)"
```

Copy the generated key and add it to your `.env` file or Docker Compose configuration, then restart the container.

### My workers are not processing jobs, what should I check?

If background job processing is not working in your Docker setup, verify the following settings:

1. Ensure `QUEUE_CONNECTION=database` is set in both the API and worker services
2. Verify `LYCHEE_MODE=worker` is set in the worker service configuration
3. If you set `QUEUE_NAMES` yourself, keep `low` in the list: album statistics are computed on that queue
4. Give the worker the same `.env` as the web service, `V8_ENABLED` included
5. Check the worker logs for any errors:

```bash
docker-compose logs -f lychee_worker
```

Review the logs for any error messages that might indicate configuration issues or connection problems.

### I'm having upload issues with Docker, what can I do?

Upload problems in Docker deployments are typically related to volume mounting or permissions:

1. Verify that your volume mounts point to the correct paths in your `docker-compose.yml`
2. Check that file permissions on host directories allow the container user to write; `PUID` and `PGID` set the user and group the container runs as
3. Ensure the uploads directory (typically `./lychee/uploads`) exists on the host and is writable

You can check directory permissions on your host system with:

```bash
ls -la ./lychee/
```

If needed, adjust permissions to allow the container to write to the uploads directory.

### I'm experiencing performance issues with Docker, what should I check?

If your Dockerized Lychee instance is running slowly, consider the following:

1. Add worker services for background processing of resource-intensive tasks
2. Verify FrankenPHP is running correctly (you should see FrankenPHP mentioned in the logs, not nginx)
3. Ensure `QUEUE_CONNECTION` is set to enable asynchronous job processing

You can check the logs of the web service to verify FrankenPHP is active:

```bash
docker compose logs lychee_api
```

### I just updated to 7.3+ and I get PHP Fatal error: Uncaught RuntimeException: A facade root has not been set.

This error is misleading. Version 7.3 added support for LDAP, which required the `php-ldap` extension.
Since version 7.5.1, `php-ldap` is optional and only needed if you enable LDAP authentication (`LDAP_ENABLED=true`): update to the latest version, or install `php-ldap`.
Verify that you have all the required PHP extensions installed.

### I'm getting database connection errors in Docker, what can I do?

Database connection issues in Docker are usually related to service configuration:

1. Ensure the database service name in your `docker-compose.yml` matches the `DB_HOST` value in your configuration
2. Verify database credentials (`DB_USERNAME`, `DB_PASSWORD`, `DB_DATABASE`) are correct and match between services
3. Check that the database service is healthy and running:

```bash
docker-compose ps lychee_db
```

If the database service shows as unhealthy or restarting, check its logs for more details:

```bash
docker-compose logs lychee_db
```

### After an upgrade, my album thumbnails are missing, what can I do?

Album covers are precomputed since version 7: recompute them with this command, inside your Lychee container (`lychee-api` in the official `docker-compose.yaml`):

```bash
docker exec -it lychee-api php artisan lychee:recompute-album-stats
```

The jobs it queues need a running [queue worker](#my-workers-are-not-processing-jobs-what-should-i-check). You can also open **Admin**, then **Maintenance**, and use **Album Precomputed Fields**.

### When I do X, I get an error API not found, what can I do?

Open the dev modules of your browser (usually by pressing `F12`) and open the Network tab.
Redo the action with Network tab open and look at the response of the last query (most likely a red line).
If it is an error 404 or 500, see below, otherwise look at our [issues](https://github.com/LycheeOrg/Lychee/issues) (including the closed ones).
If nothing helps, don't hesitate to open a new one.

### I have an error 404 and I'm using Apache, what can I do?

Verify that the rewrite rules of your server are correctly applied. See [Apache](/docs/getting-started/manual-installation/#apache).

### I have an error 404 and I'm using Nginx, what can I do?

Verify that the rewrite rules of your server are correctly applied. See [nginx](/docs/getting-started/manual-installation/#nginx).

### I have an error 404 and I'm using php -S, what can I do?

Instead of doing `php -S 127.0.0.1:8888` inside `Lychee/public` do `php artisan serve --port=8888` inside Lychee.
This will ensure that the paths and routes are correctly followed.

:::note
Note that the `serve` command should only be used for testing and debugging. It should not be used on a production server.
:::


### I have an error 500, it says 'Class "Mockery" not found', what can I do?

This is because your `APP_ENV` is set to `testing` and you are using production dependencies.
Lychee is trying to mock the requests for test purposes.

To resolve the issue, edit the `.env` file and set `APP_ENV` to something other than `testing`, for example `APP_ENV=production`.

### I have an error 500, what can I do?

Edit the `.env` file and set `APP_DEBUG` to `true`, this will allow the errors to be displayed with the trace.

### I have an error 419 in the Network tab, what is going on?

A 419 means the session or its CSRF token was not accepted. Check that:

- `SESSION_DRIVER` is not `array`: with `array`, sessions are kept in memory for one request only, which is meant for testing. Use `file`, the default.
- `APP_URL` matches the address you open Lychee at.
- `SESSION_SECURE_COOKIE` is not `true` if you open Lychee over plain HTTP.

If the 419 happens when calling the API from a script, authenticate with an API token instead, see [API](/docs/administration/api/#authentication-and-csrf).


### I can't upload (large) photos.

Issues may occur when trying to upload photos with large **file sizes** or large **resolutions**.

If you experience problems uploading photos with large **file sizes**, you might want to change the PHP parameters in `.htaccess` (if you are using the PHP Apache module) or in `public/.user.ini` (if you are using PHP with CGI or FastCGI).

> If you modify the `.user.ini` file, you may want to run `git update-index --assume-unchanged public/.user.ini` afterwards.

If possible, change these settings directly in your `php.ini`. We recommend to increase the values of the following properties:

```ini
max_execution_time = 200
post_max_size = 100M
upload_max_filesize = 100M
memory_limit = 256M
```

The official Docker image already sets 128M for uploads.

Also check the settings for your web server (e.g. `client_max_body_size` in nginx) allow for large uploads.
Lychee sends uploads in chunks: with the default `upload_chunk_size` of `0 B`, the chunk size is derived from `upload_max_filesize`, `post_max_size` and `memory_limit`. If your web server only accepts smaller requests, lower `upload_chunk_size` accordingly.

If problems occur when uploading photos with large **resolutions**, the issue may lie with **ImageMagick Security Policy**.
Review and edit the options in its `policy.xml` (for example `/etc/ImageMagick-6/policy.xml`; the Docker image builds ImageMagick 7 under `/opt/imagemagick`).
Editing the `width`, `height` and `memory` options can help with enabling upload of images with larger resolutions.

For more information, see [here](https://legacy.imagemagick.org/script/security-policy.php) for ImageMagick 6 and [here](https://imagemagick.org/script/security-policy.php) for ImageMagick 7.

### What does _Upstream sent too big header_ error message mean?

This error may be seen from your browser's console if you're trying to debug something with Lychee. If using `nginx`, try adding the following to Lychee's config and reload nginx's service:
```nginx
fastcgi_buffers 16 16k;
fastcgi_buffer_size 32k;
```

### Why don't my videos have thumbnails?

You will need ffmpeg (and ffprobe) installed on your server, see the [Installation Guide](/docs/getting-started/installation/). The official Docker image already includes it.

Once this is taken care of, check the
[`has_ffmpeg` setting](/docs/getting-started/settings/): `1` means ffmpeg is used, `2` that Lychee has not tested it yet, and `0` that it is turned off. Lychee sets it to `0` if it can't find the binaries the first time it tries.
The Lychee log then contains `FFmpeg is disabled by configuration` or `FFmpeg not found`.

If that doesn't help, check if metadata is extracted correctly from the
video files.  While viewing a video file in Lychee, simply open the info
sidebar (_i_) and check if the resolution, duration, and frame rate are
reported correctly.  If they are not, you may need to let Lychee know the
location of your `ffprobe` binary.  The Lychee log will
contain a `Given path () to the ffprobe binary is invalid` error if this is
the issue.

Set the `ffprobe_path` and `ffmpeg_path` settings (expert settings in the
_Image Processing_ section; their defaults are the paths found when Lychee was installed, or `/usr/bin/ffprobe` and `/usr/bin/ffmpeg`)
to your correct binary locations. If unsure, you can try running
`which ffprobe` and `which ffmpeg` on the server.

In old versions of Lychee, these paths had to be patched in the PHP
files directly; this is no longer needed.

### Composer can't create a cache directory

* When running Composer, you may notice the following warning:
```
Cannot create cache directory /home/$USER/.composer/cache/files/, or directory is not writable. Proceeding without cache
```
* You can specify Composer's cache directory with the environment variable `COMPOSER_CACHE_DIR=`. For Lychee, the cache is not necessary, and you can both disable it and hide the warning by specifying the location of the cache as `/dev/null` ([information](https://github.com/composer/composer/commit/fd6455218e304e9b484bebb0efcdb67bb52d051d)):
```bash
COMPOSER_CACHE_DIR='/dev/null' composer update --working-dir='/var/www/Lychee'
```

### I can't access the users under settings: server error or API not found on LiteSpeed

If you receive a server error or "API not found" error under the LiteSpeed web server, try going to `cPanel` > `Mod Security` and turning the feature off.

### I know my file permissions for `storage`, `bootstrap/cache`, `public/uploads`, `public/dist` and `database` are correct and accessible by my web server user, but I'm still getting a PHP error when writing to any of these directories.

1. Make sure your PHP user and group is the same user and group as your web server by editing PHP's `www.conf`. For example, on a Fedora 32 Server system, the default user/group for php from Fedora's standard repo defaults to `apache`, even if you do not have Apache installed. 
2. On some operating systems with more restrictive SELinux rules (like Fedora 32 Server at the time of writing), you need to set the SELinux security context of these directories for them to be accessible by your web server user: 
```bash
chcon -R -t httpd_sys_rw_content_t storage
chcon -R -t httpd_sys_rw_content_t bootstrap/cache
chcon -R -t httpd_sys_rw_content_t public/uploads
chcon -R -t httpd_sys_rw_content_t public/dist
chcon -R -t httpd_sys_rw_content_t database
```

### I know port 80/443 are open on my machine, but Lychee/my server is still refusing all connections.

On some operating systems with more restrictive SELinux rules (like Fedora 32 Server at the time of writing), you need to allow your web server user to connect over the network with `setsebool -P httpd_can_network_connect on`. You can view the status of your SELinux booleans with `getsebool -a`.

### I know my SQL database is setup correctly, but Lychee is showing `SQLSTATE[HY000] [2002] No such file or directory` and is not able to make changes to the database. 

In `/var/www/html/Lychee/.env`, change `DB_HOST=localhost` to `DB_HOST=127.0.0.1`. Additionally, if `DB_PORT=` is not set, it should be set to `DB_PORT=3306` for mysql/MariaDB's default port, or whatever custom port you selected when configuring your SQL server software after installation. 

### Why are there messages about git files in my logs? (e.g. `.git/HEAD: failed to open stream: No such file or directory`)

Lychee checks for the presence of certain files to detect whether Lychee was installed as a git repository or from a release archive (.zip). It also uses them to determine which git commit is in use where applicable. This is included in the Diagnostics page to assist us in diagnosing issues.

These messages can be safely ignored.

### Import from server via symlink is failing.

If you check the logs and see an output like
```
2021-11-09 19:09:50 -- error -- App\Actions\Import\Exec::do -- 256 -- Could not import file (<path-to-image>/image.jpg): 0 symlink(): Operation not supported
```
this means that the native low-level function `symlink` fails, because the file system does not support symbolic links.
When using this import setting, symbolic links are created below the `/uploads` directory as this is the folder where the media files reside.

As a result, in order to use this function the file system on which `/uploads` resides must support symbolic links (e.g. ext3, ext4, btrfs, zfs, etc.).
_"Windows"_ file systems (e.g. NTFS, FAT, CIFS) won't work.
The directory with the original media files may still be a Windows file system.
This is, because symbolic links (as opposed to hard links) may cross file system boundaries.

### Uploads are not working with Cloudflare / behind a reverse proxy.

Check that the value of `TRUSTED_PROXIES` is correctly set in your `.env` file.

### I get an error SQLSTATE: Numeric value out of range: 1264 Out of range value for column 'legacy_id', what should I do?

Update to the latest version. Lychee no longer fills the `legacy_id` column (it was dropped from the photos table in version 6.6.6), and the `force_32bit_ids` setting that used to work around this error was removed in version 6.6.7.
