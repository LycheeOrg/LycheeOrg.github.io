# syntax=docker/dockerfile:1
# Multi-stage build: Build static assets
# This allows us to not include Node within the final container
FROM node:24 AS node_builder

RUN mkdir -p  /app/dist

WORKDIR /app

COPY src /app/src
COPY public /app/public
COPY vendor /app/vendor
COPY .npmrc /app/package.json
COPY astro.config.ts /app/astro.config.ts
COPY package.json /app/package.json
COPY package-lock.json /app/package-lock.json
COPY tsconfig.json /app/tsconfig.json

RUN \
    npm ci --no-audit --force && \
    npm run build

FROM httpd:2.4 AS base

# Set version label
LABEL maintainer="lycheeorg"

# Environment variables
ENV PUID='1000'
ENV PGID='1000'
ENV USER='lychee'
ENV PHP_TZ=UTC

COPY --from=node_builder --chown=www-data:www-data /app/dist/ /usr/local/apache2/htdocs/

# The videos are too large for git: they are assets of a release of this repository.
# New cuts go in a new release (media-v2, ...), with their new checksums.
ADD --chmod=644 --checksum=sha256:10b14423f3d5d9582612bc47c701c8ac4e37c52e39fa5ee15ee3e108bae8e262 \
    https://github.com/LycheeOrg/LycheeOrg.github.io/releases/download/media-v1/pitch-landscape.mp4 \
    /usr/local/apache2/htdocs/videos/pitch-landscape.mp4
ADD --chmod=644 --checksum=sha256:b26b19561158ec799d882ccd210d4a30721406b7588e6ea75c6a24cc2d8153d3 \
    https://github.com/LycheeOrg/LycheeOrg.github.io/releases/download/media-v1/photographers-landscape.mp4 \
    /usr/local/apache2/htdocs/videos/photographers-landscape.mp4
ADD --chmod=644 --checksum=sha256:af00c8db17566eba1766eb149acf6530d12360a329473e2bc7716475039277aa \
    https://github.com/LycheeOrg/LycheeOrg.github.io/releases/download/media-v1/v8-landscape.mp4 \
    /usr/local/apache2/htdocs/videos/v8-landscape.mp4
ADD --chmod=644 --checksum=sha256:aa1bd4c4c82435ef3d18591de4d0046d178f0c4d8cdc80e87dd4a417c15070bb \
    https://github.com/LycheeOrg/LycheeOrg.github.io/releases/download/media-v1/compare-landscape.mp4 \
    /usr/local/apache2/htdocs/videos/compare-landscape.mp4
