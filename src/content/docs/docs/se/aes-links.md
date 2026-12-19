---
title: Secure Image Links
description: Encrypt and sign image links to prevent hotlinking, URL tampering, and path traversal.
sidebar:
  order: 15
  badge:
    text: SE on v7
    variant: tip
---

Lychee can protect the URLs it generates for photo files with two independent, combinable mechanisms:

- **Temporary (signed) links** — every image URL gets a time-limited, tamper-evident signature. Free, available to everyone.
- **AES-secured links** — the file's storage path itself is encrypted, so URLs aren't guessable or enumerable. On v7, requires a [Supporter Edition](/docs/se/overview/) licence; on v8, available to everyone, Free edition included (see [below](#aes-secured-links)).

Both live under **Settings → Privacy Options** and can be turned on separately or together.

## Temporary links

When `temporary_image_link_enabled` is on, image URLs are wrapped in a Laravel signed URL: an `expires` timestamp and a `signature` query parameter (an HMAC over the full URL, keyed by `APP_KEY`) are appended. A request is rejected if the timestamp has passed, or if the signature doesn't match — which happens the moment anyone edits the path or query string, since that invalidates the HMAC.

| Setting                                  | Description                                                          | Default |
|---------------------------------------------|---------------------------------------------------------------------------|---------|
| `temporary_image_link_enabled`           | Serve all images through signed, expiring URLs.                      | off     |
| `temporary_image_link_when_logged_in`    | Also require signing for logged-in users (not just guests).          | off     |
| `temporary_image_link_when_admin`        | Also require signing for admins.                                     | off     |
| `temporary_image_link_life_in_seconds`   | How long a signed link stays valid.                                  | `86400` (24h) |

By default, logged-in users and admins are exempt from signing even when it's enabled for guests — `_when_logged_in` and `_when_admin` opt them back in. This lets you protect public/shared links without adding signature overhead to your own browsing session.

:::note[On v8]
v8 image URLs carry no Laravel signature. When a temporary link applies, the URL becomes `/image/<encrypted path>?x-mac=<code>`, where the code is a 12-digit value derived from `APP_KEY` that rotates every `temporary_image_link_life_in_seconds`; the code of the previous period is still accepted, so a link keeps working for one to two periods. The code can also be sent in an `X-Mac` header. Admins follow `temporary_image_link_when_admin` alone (on v7, an admin is only signed when both `_when_logged_in` and `_when_admin` are on).
:::

## AES-secured links

When `secure_image_link_enabled` is on, the image's storage path (e.g. `c3/3d/c661c594a5a781cd44db06828783.png`) is encrypted before it's placed in the URL, using the same `APP_KEY`/`APP_CIPHER` (AES-256-CBC by default) as the rest of Lychee — see [Configuration](/docs/getting-started/configuration/#advanced-options). Laravel's encryption is authenticated (encrypt-then-MAC), so a tampered or guessed ciphertext fails to decrypt rather than resolving to some other file. This makes it infeasible to enumerate or guess valid image URLs, even without temporary links enabled.

On v8, every edition gets AES-secured links without any setting: whenever a viewer lacks full-photo access to a photo (videos and photos without a medium variant excepted), its size-variant URLs are served as `/image/<encrypted path>` (a watermarked copy stored under its own random path keeps its plain URL), so no URL reveals where the original is stored. The same encrypted form is used whenever a temporary link applies. `secure_image_link_enabled` extends the encryption to every local image URL, including those sent to viewers with full-photo access.

| Setting                       | Description                                  | Default |
|------------------------------------|---------------------------------------------------|---------|
| `secure_image_link_enabled`   | Encrypt the storage path embedded in image URLs.  | off     |

:::note
`secure_image_link_enabled` is an expert setting, only listed in **Settings → Privacy Options** (with **Expert Mode** on) for installs with an active Supporter Edition licence. If you want to see the setting before purchasing, an admin can enable `enable_se_preview` (Settings → Lychee SE) to surface SE-tier settings without needing a licence.
:::

## How a request is verified

Both protections are enforced by a single endpoint, `GET /image/{path}`. On v7, it is only reachable at all if at least one of the two settings above is enabled — otherwise images are served directly from the storage disk's plain URL and this endpoint isn't used.

For each request on v7:

1. If temporary links apply, the `expires` timestamp and `signature` are checked first; an expired or invalid signature is rejected immediately.
2. If AES links are enabled, the path is decrypted; a payload that fails to decrypt (wrong key, corrupted, or just guessed) is rejected.
3. The decrypted/plain path is checked for path-traversal sequences (`..`, `%2e`, `%2f`, `\`) and, after resolving it, verified to still be located inside the upload storage root — rejected otherwise.
4. Only after all of the above does Lychee check whether the file actually exists, so a traversal attempt doesn't reveal whether the file it targets exists.
5. The file is streamed back.

On v8, the endpoint is always available but only accepts encrypted paths: a missing or invalid code (when a temporary link applies) is rejected with `401`, then the path is always decrypted — a plain path or any payload that fails to decrypt is rejected with `403` — and the same path checks (steps 3–5) follow.

Path-traversal attempts are rejected with an unusual `418 I'm a teapot` response rather than a generic error — this is intentional, and lets Lychee's [honeypot](/docs/administration/honeypot/) tooling recognize and rate-limit/ban repeat offenders the same way it does for other attack probes.

## S3 storage

If your `images` disk is backed by S3 (see [AWS configuration](/docs/getting-started/configuration/#aws)), none of the above applies — Lychee instead returns the bucket's public URL directly, or asks S3 for its own native pre-signed temporary URL (valid for `temporary_image_link_life_in_seconds`) if the bucket is private. S3's own access controls take over at that point.
