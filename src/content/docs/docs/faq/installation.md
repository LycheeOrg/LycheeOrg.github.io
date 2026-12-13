---
title: "Installation FAQ"
description: "Frequently asked questions about installing and setting up Lychee."
sidebar:
  order: 2
---

### How can I install Lychee without SSH access?

1. Download the latest release
2. Extract and upload the folder via FTP
3. access the website

If you are at the wrong address you will be told to go to the `public` folder.
Once open, you will be redirected to the install procedure. Completed you will be able to create an admin account and enjoy Lychee.

### How do I upgrade from Lychee v3 to Lychee v4?

The process is described [here](/docs/administration/upgrade/#upgrading-from-lychee-v3-to-v4).

### How can I back up my installation?

To back up your Lychee installation you need to perform the following steps:

1. Create a copy of at least the following parts of the Lychee directory tree (e.g., `/var/www/html/Lychee`):
```
.env
public/dist/user.css
public/dist/custom.js
public/uploads/
```
2. Dump the Lychee database to a file. E.g., if you are using MySQL, run:
```bash
mysqldump -u user -ppassword --databases lychee_database > lychee_backup.sql
```
Replace `user`, `password`, and `lychee_database` by the values of `DB_USERNAME`, `DB_PASSWORD`, and `DB_DATABASE` from the `.env` file in the Lychee folder.

### How can I migrate my installation to a new host?

1. Back up your installation as described above
2. Download the latest release of Lychee.
3. Overwrite the files with your back up
4. Restore the database on the new host, e.g., for MySQL: `mysql -u user -ppassword < lychee_backup.sql`

### Can I host Lychee with a subpath with Nginx? Like `https://example.dev/lychee/`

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

In your `.env`, set `APP_URL` to the host only and `APP_DIR` to the subpath, e.g. `APP_URL=https://example.dev` and `APP_DIR=/lychee`.

### Can I host Lychee with a subpath with Apache? Like `https://example.dev/lychee/`

Yes, the process is described [here](/docs/administration/advanced-setups/#hosting-lychee-in-a-subpath-with-apache).

### Do we really need writable `app/`?

From [#311](https://github.com/LycheeOrg/Lychee/issues/311)

Short answer: Lychee will work without a writable `app/` folder.

The minimum set of directories that need to be http-writable is as follows:
```
storage/
bootstrap/cache/
public/uploads/ (and all its sub-directories)
public/dist
```

### Can I migrate from a 64-bit system to a 32-bit system?

Yes, but it's not trivial or recommended. After copying the database:
1. Download [this](https://github.com/LycheeOrg/Lychee/raw/54d00878949906c2efd4f6ddd9e79669637c58fb/database/migrations/2019_04_07_193345_fix_32bit.php) file to your `database/migrations/` folder.
2. Run  the SQL command `delete from migrations where migration='2019_04_07_193345_fix_32bit';` to make sure it will run.
3. Run `php artisan migrate`. This should run a one-off migration that was originally added to allow 32-bit systems to migrate from Lychee v3.

This will only work on top-level albums. Subalbums will require [manual intervention](https://github.com/LycheeOrg/Lychee/issues/406#issuecomment-571378073).

### How can I stop `artisan migrate` and `composer` from running after every `git pull`?

We've set composer to install git `pre-commit` and `post-merge` hooks by default.
- The pre-commit is to help developers by checking and fixing and code style problems before they hit our testing. If you aren't committing and changes, this will not be run.
- The post-merge ensures that your dependencies, front-end build and database version are kept current (it runs `composer install`, `npm ci`, `npm run build` and `artisan migrate`). This can be disabled by creating a file `.NO_AUTO_COMPOSER_MIGRATE` in your Lychee root and deleting (if necessary) `.git/hooks/post-merge`. If you disable this script, you will need to run `composer`, `npm` and `artisan migrate` manually.
