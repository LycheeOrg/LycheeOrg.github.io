---
title: "Installation FAQ"
description: "Frequently asked questions about installing and setting up Lychee."
sidebar:
  order: 2
---

### How can I install Lychee without SSH access?

1. Download the latest release.
2. Extract it and upload the folder via FTP.
3. Open the website.

If you are at the wrong address, you are told to go to the `public` folder. Once there, you are taken through the installation, which ends with the creation of your admin account. The installer writes the `.env` file, so the Lychee folder must be writable by the web server during the installation.

### How do I upgrade from an older version?

- To version 8: see [Upgrading to version 8](/docs/administration/upgrade-v8/).
- To version 7, or from very old versions (v3 to v4): see [Upgrading](/docs/administration/upgrade/).
- Within a version: see [Updating Lychee](/docs/administration/update/).

### How can I back up my installation?

Back up the database and the files.

**On a manual installation**, copy at least:

```
.env
public/dist/user.css
public/dist/custom.js
public/uploads/
```

(or the folder set in `LYCHEE_UPLOADS`, if you moved your uploads), then the database:

- **SQLite**, the default (`DB_CONNECTION=sqlite`): copy the database file, `database/database.sqlite` unless `DB_DATABASE` says otherwise, while Lychee is not writing to it;
- **MySQL or MariaDB**: `mysqldump -u user -ppassword --databases lychee_database > lychee_backup.sql`;
- **PostgreSQL**: `pg_dump -U user lychee_database > lychee_backup.sql`.

Replace `user`, `password` and `lychee_database` with the values of `DB_USERNAME`, `DB_PASSWORD` and `DB_DATABASE` from your `.env`.

**With Docker**, back up your `.env`, the uploads folder mounted in the container (`./lychee/uploads` in the official `docker-compose.yaml`), any `user.css` or `custom.js` you mounted, and the database: dump it from the database container, for example `docker compose exec lychee_db mariadb-dump -u user -ppassword lychee_database > lychee_backup.sql`.

### How can I move my installation to a new host?

1. Back up your installation as described above.
2. Install the same version of Lychee on the new host.
3. Restore your files and `.env` over it.
4. Restore the database: copy the SQLite file, or for MySQL `mysql -u user -ppassword < lychee_backup.sql`.

If the address of the gallery changes, update `APP_URL` in your `.env`.

### Can I host Lychee in a subpath with Nginx, like `https://example.dev/lychee/`?

Yes, here is a configuration to help you:

```nginx
location ^~ /lychee {
    alias /var/www/lychee/public;
    index index.php;
    try_files $uri $uri/ @lychee;
    location ~ \.php$ {
        if (!-e $request_filename) {
            rewrite ^/lychee/?(.*)$ /lychee/index.php?/$1 last;
            break;
        }
        fastcgi_pass unix:/var/run/php/php8.4-fpm.sock;
        fastcgi_index index.php;
        include fastcgi_params;
        fastcgi_param SCRIPT_FILENAME $request_filename;
    }
}
location @lychee {
    rewrite /lychee/(.*)$ /lychee/index.php?/$1 last;
}
```

In your `.env`, set `APP_URL` to the host only and `APP_DIR` to the subpath, for example `APP_URL=https://example.dev` and `APP_DIR=/lychee`. Hosting in a subpath works, but a dedicated domain or subdomain is simpler and recommended.

### Can I host Lychee in a subpath with Apache, like `https://example.dev/lychee/`?

Yes, see [Hosting Lychee in a subpath with Apache](/docs/administration/advanced-setups/#hosting-lychee-in-a-subpath-with-apache).

### Which folders must be writable?

Lychee works without a writable `app/` folder. The web server must be able to write to:

```
storage/
storage/tmp/extract, storage/tmp/jobs, storage/tmp/uploads
bootstrap/cache/
public/uploads/ (and all its sub-directories)
public/dist/
database/ (with SQLite: the folder and the database file)
```

and to the Lychee folder itself during the web installation, which writes the `.env` file.

### How can I stop `artisan migrate` and `composer` from running after every `git pull`?

Composer installs git `pre-commit` and `post-merge` hooks by default.

- The `pre-commit` hook helps developers by checking and fixing code style before it reaches our tests. It only runs when you commit.
- The `post-merge` hook keeps your dependencies, front end and database current: it runs `composer install`, `artisan migrate` and `artisan optimize`, and builds the front end (`npm ci`, `npm run build`) on production installations.

To turn it off, create a file named `.NO_AUTO_COMPOSER_MIGRATE` at the root of your Lychee folder. Deleting `.git/hooks/post-merge` is not enough: Composer installs it again. You then run `composer`, `npm` and `artisan migrate` yourself.
