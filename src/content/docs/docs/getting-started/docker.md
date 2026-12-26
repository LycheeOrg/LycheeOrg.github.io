---
title: "Docker"
description: "Deploy Lychee using Docker and Docker Compose with FrankenPHP."
sidebar:
  order: 2
---

### Overview

The recommended way to install Lychee is via Docker using the official image at `ghcr.io/lycheeorg/lychee`. The Docker image provides a complete, production-ready deployment with all dependencies included.

As of Version 7, the default Docker image uses **FrankenPHP with Laravel Octane** instead of the traditional nginx + PHP-FPM stack. This modern architecture delivers dramatic performance improvements:
- Boot time reduced from 40-60ms to 4-6ms per request
- 3-4x better throughput
- Significantly reduced latency
- Framework components kept in memory and reused across requests

### Available Tags

The following tags are available (the images are also published on Docker Hub as `lycheeorg/lychee`):

* `latest`: Latest stable Lychee release using FrankenPHP
* `v[NUMBER]`: Specific stable version (e.g., `v8.0.0`) using FrankenPHP
* `v[MAJOR]`: Latest stable release of a major version (e.g., `v8`) using FrankenPHP
* `edge`: Current development/bleeding edge builds (`master` branch) using FrankenPHP
* `latest-legacy`, `edge-legacy`, `v[NUMBER]-legacy`: Same as above, using nginx + PHP-FPM (deprecated)
* `-telemetry` variants of all the above (e.g., `latest-telemetry`, `edge-legacy-telemetry`): with [OpenTelemetry tracing](/docs/getting-started/configuration/#tracing-opentelemetry) installed. Tracing stays off until `OTEL_PHP_AUTOLOAD_ENABLED=true` is set.

**Recommendation:** Use `latest` or specific version tags for production deployments.

## Quick Start

### Docker Compose (Recommended)

The recommended way to deploy Lychee is with Docker Compose.

:::tip
Not sure which options you need? Use the [**Docker Compose Wizard**](/wizard/) to generate a ready-to-run `docker-compose.yaml` and `.env` tailored to your setup (database, workers, reverse proxy, OAuth, and more) — right in your browser, no install required.
:::

Alternatively, use the official template as a starting point and edit it by hand:

[https://github.com/LycheeOrg/Lychee/blob/master/docker-compose.yaml](https://github.com/LycheeOrg/Lychee/blob/master/docker-compose.yaml)

Start the services:

```bash
docker-compose up -d
```

## Volume Mounts

### Version 7+ (FrankenPHP)

The current volume structure for Version 7 and later:

```yaml
volumes:
  - ./lychee/uploads:/app/public/uploads           # Photo storage
  - ./lychee/storage/app:/app/storage/app          # Optional: Application storage
  - ./lychee/logs:/app/storage/logs                # Log files
  - ./lychee/tmp:/app/storage/tmp                  # Temporary files
  - ./conf/user.css:/app/public/dist/user.css      # Optional: Custom CSS
  - ./conf/custom.js:/app/public/dist/custom.js    # Optional: Custom JavaScript
```

The `-legacy` images (nginx + PHP-FPM) use the same paths.

### Version 6 (no longer supported)

The Version 6 image used the following volume structure. The Version 7 images refuse to start when they detect it (a `/conf/.env` file):

```yaml
volumes:
  - ./lychee/conf:/conf       # Configuration
  - ./lychee/uploads:/uploads # Photo storage
  - ./lychee/sym:/sym         # Symbolic links
  - ./lychee/logs:/logs       # Log files
  - ./lychee/tmp:/lychee-tmp  # Temporary files
```

**Important:** If you're upgrading from Version 6 to Version 7, you must update your volume mounts. See the [upgrade documentation](/docs/administration/upgrade/) for migration steps.

## Environment Variables

### Database Configuration

Configure your database connection:

```yaml
environment:
  - DB_CONNECTION=mysql           # mysql, pgsql, or sqlite
  - DB_HOST=lychee_db            # Database hostname
  - DB_PORT=3306                 # Database port
  - DB_DATABASE=lychee           # Database name
  - DB_USERNAME=lychee           # Database username
  - DB_PASSWORD=lychee           # Database password
```

### Basic Configuration

Common environment variables:

```yaml
environment:
  - APP_URL=http://localhost:8000  # Your public URL
  - APP_DEBUG=false                # Enable debug mode (development only)
  - APP_KEY=base64:YOUR_APP_KEY_HERE  # Application encryption key (generate with `php artisan key:generate --show` or use `openssl rand -base64 32`)
  - TIMEZONE=UTC                   # Server timezone
```

### Access Rights Configuration

```yaml
environment:
  - PUID=1000          # User ID for file permissions (33-65534, defaults to 33 = www-data)
  - PGID=1000          # Group ID for file permissions (33-65534, defaults to 33 = www-data)
  #- RUN_AS_ROOT=yes    # Run PHP processes as root (yes/no), disabled by default for security
  #- SKIP_PERMISSIONS_CHECKS=yes  # Skip the permission fix-up of the uploads folder at startup (slow on large galleries)
```

### Serving Protected Files (X-Accel-Redirect)

Both images (FrankenPHP and `-legacy`) let the web server send protected files (secure image links, face photos...) after Lychee has authorized the request, instead of streaming them from PHP. The entrypoint sets `X_ACCEL_REDIRECT_ENABLED=true` when it is not set. To turn it off, set it in the container environment (`environment:` or `env_file:`), not in a `.env` file mounted at `/app/.env`:

```yaml
environment:
  - X_ACCEL_REDIRECT_ENABLED=false
```

## Advanced Features

### Worker Mode for Horizontal Scaling (Recommended)

Version 7 introduces worker mode for processing background jobs independently. This enables horizontal scaling for improved performance with large photo uploads and processing tasks.

#### Basic Setup (Without Workers)

The basic single-service setup handles both web requests and background jobs.
However, the requests are limited to 30s by default (`LYCHEE_MAX_EXECUTION_TIME`), which may not be sufficient for large uploads or processing.

```yaml
services:
  lychee:
    image: ghcr.io/lycheeorg/lychee:latest
    # ... volumes, environment, etc.
```

#### Advanced Setup (With Workers)

For better performance, run dedicated worker services:

```yaml
services:
  lychee_api:
    image: ghcr.io/lycheeorg/lychee:latest
    container_name: lychee
    ports:
      - "8000:8000"
    volumes:
      - ./lychee/uploads:/app/public/uploads
      - ./lychee/storage/app:/app/storage/app
      - ./lychee/logs:/app/storage/logs
      - ./lychee/tmp:/app/storage/tmp
      - ./lychee/conf/.env:/app/.env:ro
    environment:
      - DB_CONNECTION=mysql
      - DB_HOST=lychee_db
      - QUEUE_CONNECTION=database  # CRITICAL: Enable queue processing
      # ... other environment variables
    depends_on:
      - lychee_db
    networks:
      - lychee

  lychee_worker:
    image: ghcr.io/lycheeorg/lychee:latest
    container_name: lychee_worker
    volumes:
      - ./lychee/uploads:/app/public/uploads
      - ./lychee/storage/app:/app/storage/app
      - ./lychee/logs:/app/storage/logs
      - ./lychee/tmp:/app/storage/tmp
      - ./lychee/conf/.env:/app/.env:ro
    environment:
      - LYCHEE_MODE=worker         # CRITICAL: Run in worker mode
      - DB_CONNECTION=mysql
      - DB_HOST=lychee_db
      - DB_PORT=3306
      - DB_DATABASE=lychee
      - DB_USERNAME=lychee
      - DB_PASSWORD=lychee
      - QUEUE_CONNECTION=database  # CRITICAL: Must match API service
      # ... other environment variables
    depends_on:
      - lychee_db
      - lychee_api
    networks:
      - lychee
```

**Critical Requirements for Worker Mode:**
1. Set `QUEUE_CONNECTION=database` (or `redis`) in **both** API and worker services
2. Set `LYCHEE_MODE=worker` in worker service only
3. Ensure both services share the same database and volume mounts
4. Set `CACHE_STORE=database` (or `redis`) for **both** services: the default `file` cache is not shared between containers, and the Diagnostics page warns about it

The worker can be tuned with the following optional variables:
- `QUEUE_NAMES`: queues processed by the worker, in order (default `high,default,low`). Keep `low` in the list: album statistics, covers and sizes are recomputed by jobs on that queue. Set it in `.env` so that the Diagnostics page of the web container can check it.
- `WORKER_MAX_TIME`: seconds after which the worker process is restarted (default `3600`)

Database migrations are only run by the web container; the worker waits for them to be applied before starting.

#### Scaling Workers

Run multiple worker instances for parallel processing:

**Option 1: Using replicas (Docker Swarm/Compose v3)**

```yaml
lychee_worker:
  image: ghcr.io/lycheeorg/lychee:latest
  deploy:
    replicas: 3  # Run 3 worker instances
  # ... rest of configuration
```

**Option 2: Multiple named services**

```yaml
lychee_worker_1:
  image: ghcr.io/lycheeorg/lychee:latest
  container_name: lychee_worker_1
  environment:
    - LYCHEE_MODE=worker
  # ... rest of configuration

lychee_worker_2:
  image: ghcr.io/lycheeorg/lychee:latest
  container_name: lychee_worker_2
  environment:
    - LYCHEE_MODE=worker
  # ... rest of configuration
```

### Additional Services in the Official Template

Besides `lychee_api`, `lychee_worker` and `lychee_db` (MariaDB 11), the official `docker-compose.yaml` defines:

* `lychee_facial_recognition`: the [facial recognition](/docs/features/facial-recognition/) service (`ghcr.io/lycheeorg/lychee-facial-recognition`), started by default. Its API key must match `AI_VISION_FACE_API_KEY`.
* `lychee_nsfw_classification`: the [NSFW classification](/docs/se/nsfw-classification/) service (`ghcr.io/lycheeorg/lychee-nsfw-classification`), only started with `--profile nsfw`.
* `lychee_geo_decoding`: a [local reverse geo-decoding](/docs/getting-started/configuration/#local-reverse-geo-decoding) service (`ghcr.io/lycheeorg/lychee-reverse-geo-coding`, v8 only), only started with `--profile geo-decoding`. Point Lychee to it with `LOCAL_GEO_DECODING_URL=http://lychee_geo_decoding:8080`.
* `phpmyadmin`: only started with `--profile phpmyadmin`.

```bash
docker compose --profile nsfw --profile geo-decoding up -d
```

### Docker Secrets

For sensitive information, use Docker secrets instead of environment variables:

```yaml
services:
  lychee:
    image: ghcr.io/lycheeorg/lychee:latest
    environment:
      - DB_PASSWORD_FILE=/run/secrets/db_password
      - APP_KEY_FILE=/run/secrets/app_key
      # - REDIS_PASSWORD_FILE=/run/secrets/redis_password
      # - GITHUB_CLIENT_SECRET_FILE=/run/secrets/github_client_secret
    secrets:
      - db_password
      - app_key
      # - redis_password
      # - github_client_secret

secrets:
  app_key:
    file: ./secrets/app_key.txt
  db_password:
    file: ./secrets/db_password.txt
  # redis_password:
  #   file: ./secrets/redis_password.txt
  # github_client_secret:
  #   file: ./secrets/github_client_secret.txt
```

Supported `_FILE` variables (set `<VAR>_FILE` and leave `<VAR>` unset):
- `APP_KEY_FILE`
- `DB_PASSWORD_FILE`
- `REDIS_PASSWORD_FILE`
- `KEYGEN_API_KEY_FILE`
- `AWS_ACCESS_KEY_ID_FILE`, `AWS_SECRET_ACCESS_KEY_FILE`
- `MAILGUN_SECRET_FILE`, `POSTMARK_TOKEN_FILE`
- `AI_VISION_FACE_API_KEY_FILE`, `AI_VISION_NSFW_API_KEY_FILE`
- The OAuth client secrets: `AMAZON_SIGNIN_SECRET_FILE`, `APPLE_CLIENT_SECRET_FILE`, `AUTHELIA_CLIENT_SECRET_FILE`, `AUTHENTIK_CLIENT_SECRET_FILE`, `FACEBOOK_CLIENT_SECRET_FILE`, `GITHUB_CLIENT_SECRET_FILE`, `GOOGLE_CLIENT_SECRET_FILE`, `KANIDM_CLIENT_SECRET_FILE`, `KEYCLOAK_CLIENT_SECRET_FILE`, `MASTODON_SECRET_FILE`, `MICROSOFT_CLIENT_SECRET_FILE`, `NEXTCLOUD_CLIENT_SECRET_FILE`, `POCKETID_CLIENT_SECRET_FILE`

`MAIL_PASSWORD` has no `_FILE` variant. The image also ships `/usr/local/bin/create-admin-user.sh`, which reads `ADMIN_USER` and `ADMIN_PASSWORD_FILE` (or `ADMIN_PASSWORD`), but the entrypoint does not run it: create the admin account on first visit instead.

## Configuration Management

### Environment File (.env)

**Important:** Due to the FrankenPHP architecture, the `.env` file is read once at container startup and kept in memory. Any changes to the `.env` file require a container restart to take effect:

```bash
docker-compose restart lychee
```

### Configuration Priority

Configuration values are applied in this order (highest to lowest priority):
1. Environment variables passed via `docker-compose.yml` or `docker run`
2. Values in mounted `.env` file
3. Default values from Lychee's `config/*.php` files (`.env.example` is not read)

**Note:** When restarting containers, environment variables from docker-compose will override values in the mounted `.env` file. Modify configuration in your docker-compose file rather than editing files inside the container.

## Upgrading

### From Version 6 to Version 7

Version 7 introduces breaking changes to the Docker setup. **You must update your docker-compose configuration** when upgrading from v6 to v7. Simply changing the image tag will not work.

See the detailed [upgrade documentation](/docs/administration/upgrade/#major-changes-in-version-7) for complete migration instructions, including:
- Volume mount changes
- Service architecture updates
- Environment variable changes
- Worker mode configuration

The same changes apply when you go from Version 6 straight to Version 8: there is no need to install Version 7 in between.

### From Version 7 to Version 8

Only the image tag changes: your docker-compose configuration stays as it is. See [Upgrading to version 8](/docs/administration/upgrade-v8/).

### General Upgrade Process

For routine updates:

1. **Backup your data:**
   ```bash
   # Backup database
   docker exec lychee_db mysqldump -u lychee -p lychee > lychee_backup.sql

   # Backup uploads
   cp -r ./lychee ./lychee_backup
   ```

2. **Pull the latest image:**
   ```bash
   docker-compose pull
   ```

3. **Restart services:**
   ```bash
   docker-compose down
   docker-compose up -d
   ```

4. **Check the migrations:** the web container runs `php artisan migrate --force` at every start, so no manual step is needed. Check its logs if something went wrong:
   ```bash
   docker-compose logs lychee
   ```

## Troubleshooting

### Check Service Status

```bash
docker-compose ps
```

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f lychee

# Worker logs
docker-compose logs -f lychee_worker
```

### Common Issues

**Workers not processing jobs:**
- Verify `QUEUE_CONNECTION=database` is set in both API and worker services
- Verify `LYCHEE_MODE=worker` is set in worker service
- Check worker logs: `docker-compose logs -f lychee_worker`

**Upload issues:**
- Verify volume mounts point to correct paths
- Check file permissions on host directories
- Ensure uploads directory exists and is writable

**Performance issues:**
- Consider adding worker services for background processing
- Verify FrankenPHP is running (check logs for FrankenPHP, not nginx)
- Ensure `QUEUE_CONNECTION` is set for async job processing

**Database connection errors:**
- Ensure database service name matches `DB_HOST` value
- Verify database credentials are correct
- Check database service is healthy: `docker-compose ps lychee_db`

**Configuration changes not applying:**
- Remember to restart container after `.env` changes: `docker-compose restart lychee`
- Verify environment variables in docker-compose.yml take precedence over `.env` file

### Getting Help

For additional support:
- [GitHub Discussions](https://github.com/LycheeOrg/Lychee/discussions)
- [Discord Server](https://discord.gg/y4aUbnF)
- [FAQ](/docs/faq/troubleshooting/)

## Performance Optimization

### Recommended Setup for Large Galleries

For galleries with thousands of photos:

1. **Use worker services** for background processing
2. **Scale workers** based on your hardware (2-4 workers recommended)
3. **Use Redis** for queue backend instead of database:
   ```yaml
   environment:
     - QUEUE_CONNECTION=redis
     - REDIS_HOST=redis
     - REDIS_PORT=6379
   ```
4. **Allocate sufficient resources** in docker-compose:
   ```yaml
   deploy:
     resources:
       limits:
         memory: 2G
       reservations:
         memory: 1G
   ```

### FrankenPHP Benefits

The FrankenPHP-powered Version 7 image provides significant performance improvements over Version 6:

- **Faster boot times:** 4-6ms vs 40-60ms per request
- **Better throughput:** 3-4x improvement in requests per second
- **Lower latency:** Reduced response times across all operations
- **Memory efficiency:** Framework components kept in memory and reused

These improvements are automatic when using Version 7 - no additional configuration required.

## Security Considerations

1. **Use Docker secrets** for sensitive credentials in production
2. **Mount `.env` as read-only** (`:ro`) to prevent modifications
3. **Use strong passwords** for database and admin accounts
4. **Keep images updated** to receive security patches
5. **Run behind a reverse proxy** (nginx, Traefik, Caddy) with TLS
6. **Restrict network access** using Docker networks
7. **Use specific version tags** instead of `latest` in production for reproducible deployments

<!-- ## Example: Complete Production Setup

A complete production-ready setup with MySQL, Redis, workers, and TLS:

```yaml
version: '3.8'

services:
  lychee_db:
    image: mariadb:11
    container_name: lychee_db
    restart: unless-stopped
    environment:
      - MYSQL_ROOT_PASSWORD_FILE=/run/secrets/mysql_root_password
      - MYSQL_DATABASE=lychee
      - MYSQL_USER=lychee
      - MYSQL_PASSWORD_FILE=/run/secrets/mysql_password
    volumes:
      - ./lychee/mysql:/var/lib/mysql
    networks:
      - lychee
    secrets:
      - mysql_root_password
      - mysql_password

  redis:
    image: redis:7-alpine
    container_name: lychee_redis
    restart: unless-stopped
    networks:
      - lychee

  lychee_api:
    image: ghcr.io/lycheeorg/lychee:latest
    container_name: lychee
    restart: unless-stopped
    ports:
      - "127.0.0.1:8000:8000"
    volumes:
      - ./lychee/uploads:/app/public/uploads
      - ./lychee/storage/app:/app/storage/app
      - ./lychee/logs:/app/storage/logs
      - ./lychee/tmp:/app/storage/tmp
      - ./lychee/conf/.env:/app/.env:ro
    environment:
      - APP_URL=https://photos.example.com
      - DB_CONNECTION=mysql
      - DB_HOST=lychee_db
      - DB_PORT=3306
      - DB_DATABASE=lychee
      - DB_USERNAME=lychee
      - DB_PASSWORD_FILE=/run/secrets/mysql_password
      - QUEUE_CONNECTION=redis
      - REDIS_HOST=redis
      - REDIS_PORT=6379
      - TIMEZONE=America/New_York
    depends_on:
      - lychee_db
      - redis
    networks:
      - lychee
    secrets:
      - mysql_password

  lychee_worker:
    image: ghcr.io/lycheeorg/lychee:latest
    container_name: lychee_worker
    restart: unless-stopped
    deploy:
      replicas: 2
    volumes:
      - ./lychee/uploads:/app/public/uploads
      - ./lychee/storage/app:/app/storage/app
      - ./lychee/logs:/app/storage/logs
      - ./lychee/tmp:/app/storage/tmp
      - ./lychee/conf/.env:/app/.env:ro
    environment:
      - LYCHEE_MODE=worker
      - DB_CONNECTION=mysql
      - DB_HOST=lychee_db
      - DB_PORT=3306
      - DB_DATABASE=lychee
      - DB_USERNAME=lychee
      - DB_PASSWORD_FILE=/run/secrets/mysql_password
      - QUEUE_CONNECTION=redis
      - REDIS_HOST=redis
      - REDIS_PORT=6379
      - TIMEZONE=America/New_York
    depends_on:
      - lychee_db
      - redis
      - lychee_api
    networks:
      - lychee
    secrets:
      - mysql_password

networks:
  lychee:

secrets:
  mysql_root_password:
    file: ./secrets/mysql_root_password.txt
  mysql_password:
    file: ./secrets/mysql_password.txt
```

Run behind a reverse proxy (nginx, Traefik, or Caddy) to handle TLS termination and expose the service on port 443. -->
