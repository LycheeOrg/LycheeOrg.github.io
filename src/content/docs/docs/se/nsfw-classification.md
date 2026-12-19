---
title: NSFW Classification
description: Automatically detect and moderate sensitive content in uploaded photos.
sidebar:
  order: 14
  badge:
    text: SE
    variant: tip
---

:::note
Sensitive content detection is a [Supporter Edition](/docs/se/overview/) feature, **disabled by default**. Like [Facial Recognition](/docs/features/facial-recognition/), it needs a separate service that you run next to Lychee.
:::

Lychee can scan photos for nudity and act on what it finds, depending on how much you trust the person who uploaded them: let the photo through, hold it for an admin to review, mark its album as sensitive, or delete it. The detection runs in a separate service, [Lychee-NSFW-Classification](https://github.com/LycheeOrg/Lychee-NSFW-Classification), built on [NudeNet](https://github.com/notAI-tech/NudeNet).

:::caution[License: AGPL-3.0, not MIT]
Unlike every other LycheeOrg repository (MIT licensed), the **Lychee-NSFW-Classification service is licensed under the GNU Affero General Public License v3.0 (AGPL-3.0)**, because it depends on NudeNet, which is AGPL-3.0. This only affects the classification service: Lychee itself remains MIT licensed.
:::

## How the classifier works

### What NudeNet sees

NudeNet is an object detector. It looks at the photo (scaled down to 320 × 320 pixels) and returns the body parts it recognises, each with a **label**, a **confidence** score and a box around it. It knows 18 labels:

| Exposed | Covered | Other |
|---|---|---|
| `FEMALE_GENITALIA_EXPOSED`, `MALE_GENITALIA_EXPOSED`, `ANUS_EXPOSED`, `FEMALE_BREAST_EXPOSED`, `MALE_BREAST_EXPOSED`, `BUTTOCKS_EXPOSED`, `BELLY_EXPOSED`, `ARMPITS_EXPOSED`, `FEET_EXPOSED` | `FEMALE_GENITALIA_COVERED`, `ANUS_COVERED`, `FEMALE_BREAST_COVERED`, `BUTTOCKS_COVERED`, `BELLY_COVERED`, `ARMPITS_COVERED`, `FEET_COVERED` | `FACE_FEMALE`, `FACE_MALE` |

NudeNet itself drops anything it is less than 25 % sure of. Above that, it is a statistical guess, not an understanding of the picture: a petal can read as skin. On the demo library of this documentation, two photos of flowers came back as `BUTTOCKS_EXPOSED` at 30 % and `BELLY_EXPOSED` at 33 %.

### From detections to decisions

The **preset** sorts labels into three tiers:

- **Block**: content you never want, for example exposed genitalia;
- **Review**: content an admin should look at before it is public;
- **Sensitive**: content that may stay, but whose album should be marked [sensitive](/docs/features/sensitive-albums/).

A detection counts in a tier when its label is in the tier's list, its confidence reaches the tier's threshold, and it covers a large enough share of the photo. A label listed in two tiers counts in both. The thresholds are settings of the service (see [Fewer false positives](#fewer-false-positives)); Lychee only chooses the preset.

Lychee then decides what to do with the photo from the tiers that fired and the **trust level** of the upload: see [Trust levels](#trust-levels).

### The scan, step by step

1. A photo is uploaded. Lychee queues a scan job, which sends the service the **path of the original file**, relative to your uploads folder, and marks the photo **pending**.
2. The service reads the file from the uploads folder, which must be shared with it (see [Self-hosting](#self-hosting-the-ai-vision-service)), and answers at once; the detection runs in its own queue.
3. When it is done, the service sends the findings back to Lychee, authenticated with the shared API key.
4. Lychee stores the findings that fell in a tier, applies the actions, and marks the photo as scanned (or **failed** when something went wrong).

What is scanned:

- photos, not videos;
- at upload, according to the trust level (Trusted uploads only with **Scan Trusted Users** on);
- and the photos never scanned or whose scan failed, when you run **Bulk NSFW Scan** on the **Maintenance** page.

Photos are not rescanned when you edit them, and a scanned photo is never scanned again from the interface. Originals stored on S3 cannot be scanned: the service needs to read the file from the shared folder.

If the service cannot be reached, the photo is marked **failed**, and the next Bulk NSFW Scan tries it again. If the service cannot call Lychee back (a wrong `VISION_NSFW_LYCHEE_API_URL`, or API keys that do not match), the photo stays **pending**, and no button resets it: check the connection both ways before you open uploads.

## Presets

Choose the preset with **Detection Preset**, in **NSFW Detection & Moderation** on the admin dashboard. The **Presets** tab lists them, with their labels, the one in use marked **Active**.

<a href="/docs/img/se/nsfw-presets.webp" title="Open the full-size screenshot"><img src="/docs/img/se/nsfw-presets.webp" alt="The Presets tab: the default preset, marked Active, blocks exposed genitalia and anus, sends exposed buttocks and female breast to review, and flags covered parts and an exposed belly as sensitive; the strict preset below blocks all exposed nudity." width="990" height="720" loading="lazy" /></a>

| Preset | Block | Review | Sensitive | For |
|---|---|---|---|---|
| **default** | exposed genitalia, anus | exposed buttocks, exposed female breast | covered female breast, genitalia, anus and buttocks; exposed belly | a general gallery |
| **strict** | all exposed nudity: genitalia, anus, breasts (female and male), buttocks | covered female breast, genitalia, buttocks and anus | exposed belly, armpits, feet | family-friendly and children's galleries |
| **moderation** | nothing | all exposed nudity | covered intimate parts, exposed belly | galleries where an admin approves everything by hand |
| **nude_female** | exposed male genitalia, anus | exposed female genitalia | exposed female breast and buttocks; covered intimate parts | boudoir and fine-art nude photography |
| **permissive** | exposed genitalia, anus | nothing | exposed breasts (female and male), exposed buttocks | adult art, medical contexts |
| **social_media** | exposed female breast, genitalia, anus | exposed buttocks, exposed male breast | covered intimate parts, exposed belly | rules like those of social networks |

No preset uses faces, or covered belly, armpits and feet.

**default** means "send no preset": the service then uses its own configuration, which is the list above unless the service sets `VISION_NSFW_PRESET` or its own tier lists. Any other preset replaces the service's tier lists for Lychee's requests.

## Trust levels

What happens to a photo depends on the trust level its upload was made at:

- a user's uploads, imports from a link, and imports from the server use the [upload trust level](/docs/administration/moderation/#which-photos-are-held) of that user;
- **admins are always Trusted**;
- visitors uploading into an album that [allows it](/docs/se/uploads/#guest-uploads) use **Upload trust level applied to anonymous (guest) uploads.**, Check by default;
- new users get **Default upload trust level assigned to newly created users.**, Trusted by default.

The level is recorded on the photo at upload: changing a user's level later does not change how their older photos are treated.

:::caution[Photos uploaded before version 7.10]
Photos uploaded before sensitive content detection existed (version 7.10) have no recorded trust level, and **Bulk NSFW Scan treats them as Check**, admins' photos included. With the default block action for Check, a block finding **deletes** the photo, and a review or sensitive finding hides it. Before you scan an older library, set the Check block action to **moderate**, and check the preset.
:::

### What happens to a photo

| Trust level | Block finding | Review finding | Sensitive finding |
|---|---|---|---|
| **Check** | **block** (deleted) by default, or moderate | held | held; its albums are marked when an admin approves it |
| **Monitor** | **moderate** (held) by default, or block | held | albums marked |
| **Trust but Verify** | **moderate** (held) by default, or block | approved | albums marked |
| **Trusted** | **approve** (logged) by default, or moderate, or block | approved | albums marked |

The block action is yours to choose per level, in **Actions**; review findings follow the table; sensitive findings mark the albums only while **Sensitive: album action** is **mark_album** (the default).

- **Deleted** (block): the photo is removed from every album and purged at once. It cannot be restored, its findings go with it, and the moderation history keeps no trace of it.
- **Held** (moderate, review): the photo is hidden from everyone but its owner and the admins, and waits on the [Moderation](/docs/administration/moderation/) page with an **NSFW Review** badge.
- **Approved**: the photo stays visible; the finding is kept, and listed on the NSFW findings page.
- **Albums marked**: every album the photo is in becomes [sensitive](#albums-marked-sensitive), at once, even if the photo itself is held.

Tiers are applied in order: block first (a deleted photo goes no further), then review (skipped if block already held the photo), then sensitive.

### Before the scan finishes

- Check uploads are hidden from the start, until an admin approves them; a clean scan does not release them.
- Other uploads are visible as soon as they are uploaded, until the scan says otherwise. To keep them hidden until their scan is done, turn on **Hide During Scan** for their level. Even then, the photo appears for a moment while the upload is processed, and notifications of new photos in an album are sent.
- A photo hidden during its scan is released when the scan finds nothing to hold. If the service is down, it stays hidden until an admin approves it, or a later Bulk NSFW Scan succeeds.

### In practice

- **A gallery of people you trust**: users are Trusted by default and are not scanned. Only visitors' uploads, at Check, are scanned, and they are held for approval anyway.
- **Public uploads**, such as guests of an event: keep guests at Check, choose the preset, and set the Check block action to **moderate** if you would rather look at a false positive than lose a photo.
- **Users you do not know well**: Monitor holds everything doubtful for review; Trust but Verify lets review findings through and holds only block findings.
- **A family-friendly gallery**: the **strict** preset, with **Scan Trusted Users** on.

## Albums marked sensitive

When a sensitive finding marks albums, Lychee marks the albums the photo is directly in, unless the album or one of its parents is already sensitive; their sub-albums become sensitive with them. Sensitive albums are left out of smart albums, search, the map and more, and can show a warning (off by default): see [Sensitive Albums](/docs/features/sensitive-albums/).

Lychee never removes the mark by itself: not when you dismiss the findings, not when you delete the photo. Unmark the album in its **Visibility** settings. For a Check upload, dismissing its findings before approving it keeps its albums unmarked.

A sensitive finding on a photo in no album follows **Sensitive: no album fallback**: `skip` (nothing happens) or `moderate` (the photo is held).

## Set it up

1. Run the classification service next to Lychee, with your uploads folder shared with it: see [Self-hosting](#self-hosting-the-ai-vision-service).
2. Set `AI_VISION_ENABLED`, the service's address and the shared API key in your `.env`: see [AI Vision](/docs/getting-started/configuration/#ai-vision-facial-recognition--nsfw-classification).
3. In **Settings → AI Vision**, turn on `ai_vision_enabled` and `ai_vision_nsfw_enabled`. The **NSFW Detection & Moderation** and **NSFW findings** tiles then appear on the admin dashboard, and **Bulk NSFW Scan** on the Maintenance page.
4. In **NSFW Detection & Moderation**, choose the preset and the actions for each trust level, and give your users the right trust level.
5. Upload a test photo, as a user at the Check level, and check that it is scanned: a finding shows on the NSFW findings page, or the photo waits on the Moderation page. **Settings → Diagnostics** only checks that the service answers; it does not test the API key, the shared folder or the call back to Lychee.
6. To scan the photos already in your library, read [the caution above](#trust-levels), then run **Bulk NSFW Scan** on the **Maintenance** page.

## The settings page

<a href="/docs/img/se/nsfw-settings-full.webp" title="Open the full-size screenshot"><img src="/docs/img/se/nsfw-settings-full.webp" alt="The NSFW Detection & Moderation settings: the General section (Enable NSFW Classification, Detection Preset, Scan Trusted Users), the Trust-Tier × Finding Matrix, the Actions section with a block action per trust level and the two sensitive settings, and the Hide During Scan switches." width="1000" height="1480" loading="lazy" /></a>

- **General**: **Enable NSFW Classification**, the **Detection Preset**, and **Scan Trusted Users** (scan Trusted uploads too; Bulk NSFW Scan always includes them).
- **Trust-Tier × Finding Matrix**: what your choices below mean, per trust level and tier: **Block** (deleted), **Moderate** (held), **Approve** (accepted, logged), **Mark album** or **Nothing**. In this screenshot, **Sensitive: album action** is set to `nothing`; by default it is `mark_album`.
- **Actions**: the block action for each level, **Sensitive: album action** and **Sensitive: no album fallback**.
- **Hide During Scan**: per level, see [Before the scan finishes](#before-the-scan-finishes).

Each change is saved at once.

## Review the findings

The **NSFW findings** tile lists the photos with findings, latest first: the photo, its title, owner and scan date, its status (**Hidden**, **NSFW Review**), its findings with their confidence (red for block, orange for review, yellow for sensitive), and its albums.

<a href="/docs/img/se/nsfw-findings.webp" title="Open the full-size screenshot"><img src="/docs/img/se/nsfw-findings.webp" alt="The NSFW findings page: two photos of flowers wrongly flagged (BUTTOCKS_EXPOSED 30%, BELLY_EXPOSED 33%) in the Botanical album, each with a dismiss button." width="1140" height="360" loading="lazy" /></a>

- The **×** of a finding dismisses that finding at once.
- The **×** at the end of a row dismisses every finding of the photo, after you confirm; so does **Dismiss selected** for the photos you ticked.

Dismissing only deletes the findings: a held photo stays held (approve it on the [Moderation](/docs/administration/moderation/) page), and a marked album stays marked.

In the photo view, press `h` to show the boxes of the findings on the photo, and again to show only block, review or sensitive ones, then hide them.

## Fewer false positives

The thresholds are settings of the classification service, in its `.env`; restart it after changing them. Lychee shows the current values, read-only, in the **Presets** tab.

- `VISION_NSFW_CONFIDENCE_THRESHOLD` (default `0.1`) is the minimum confidence for every tier. As NudeNet already drops what it is less than 25 % sure of, the default lets everything NudeNet reports through. Raise it, to `0.5` for example, to keep only the detections it is sure of.
- `VISION_NSFW_AREA_RATIO_THRESHOLD` (default `0.0`) ignores detections smaller than this share of the photo: `0.02` is 2 % of its area.
- Thresholds per tier or per label are possible too: see the service's [threshold guide](https://github.com/LycheeOrg/Lychee-NSFW-Classification/blob/master/docs/2-how-to/tune-thresholds.md). With Lychee's preset on **default**, set them as `VISION_NSFW_BLOCK__CONFIDENCE` and so on; with another preset, as `VISION_NSFW_<PRESET>__<TIER>__CONFIDENCE`, for example `VISION_NSFW_STRICT__REVIEW__CONFIDENCE=0.6`.
- A preset that leaves out a label which misfires on your photos, or **Sensitive: album action** set to `nothing`, also helps.

New thresholds apply to new scans only: photos already scanned keep their findings and their state.

## Settings

All in the **AI Vision** category of the [Settings](/docs/getting-started/settings/), and on the NSFW Detection & Moderation page:

| Setting | Description | Default |
|---|---|---|
| `ai_vision_nsfw_enabled` | Enable sensitive content detection. Requires `ai_vision_enabled`. | off |
| `ai_vision_nsfw_preset` | The [preset](#presets) sent to the service. | `default` |
| `ai_vision_nsfw_check_block_action` | Block action for Check uploads: `block` or `moderate`. | `block` |
| `ai_vision_nsfw_monitor_block_action` | Block action for Monitor uploads: `block` or `moderate`. | `moderate` |
| `ai_vision_nsfw_trust_but_verify_block_action` | Block action for Trust but Verify uploads: `block` or `moderate`. | `moderate` |
| `ai_vision_nsfw_trust_block_action` | Block action for Trusted uploads: `block`, `moderate` or `approve`. | `approve` |
| `ai_vision_nsfw_sensitive_album_action` | Whether sensitive findings mark the photo's albums: `mark_album` or `nothing`. | `mark_album` |
| `ai_vision_nsfw_sensitive_no_album_action` | Sensitive finding on a photo in no album, with `mark_album` on: `skip` or `moderate`. | `skip` |
| `ai_vision_nsfw_scan_trusted_users` | Scan Trusted uploads too (Bulk NSFW Scan always does). | off |
| `ai_vision_nsfw_monitor_hide_on_scan` | Hide Monitor uploads until their scan is done. | off |
| `ai_vision_nsfw_trust_but_verify_hide_on_scan` | Hide Trust but Verify uploads until their scan is done. | off |
| `ai_vision_nsfw_trust_hide_on_scan` | Hide Trusted uploads until their scan is done (with Scan Trusted Users on). | off |

## Self-hosting the AI Vision service

NSFW classification requires running the [Lychee-NSFW-Classification](https://github.com/LycheeOrg/Lychee-NSFW-Classification) service (FastAPI + NudeNet) alongside Lychee — **remember it is AGPL-3.0 licensed** — then pointing Lychee at it via the `AI_VISION_NSFW_URL` and `AI_VISION_NSFW_API_KEY` environment variables — see [AI Vision](/docs/getting-started/configuration/#ai-vision-facial-recognition--nsfw-classification) in the configuration reference. **Settings → Diagnostics** reports whether the service answers; it does not check the API key, the shared uploads folder or the call back to Lychee.

The service is configured independently, via its own `.env` file (copy `.env.example` to `.env`). All of its variables are prefixed `VISION_NSFW_`.

### Required

| Variable                       | Description                                                                  |
|------------------------------------|------------------------------------------------------------------------------|
| `VISION_NSFW_API_KEY`          | Shared secret, validated via the `X-API-Key` header on inbound requests and sent on outbound callbacks. Must match `AI_VISION_NSFW_API_KEY` in Lychee's own `.env`. Do not leave empty in production. |
| `VISION_NSFW_LYCHEE_API_URL`   | Lychee base URL for callbacks, no trailing slash (e.g. `https://lychee.example.com`). |

### Connectivity & storage

| Variable                          | Default          | Description                                                          |
|--------------------------------------|----------------------|---------------------------------------------------------------------------|
| `VISION_NSFW_VERIFY_SSL`          | `true`           | Verify SSL certificates on outbound callbacks. Don't disable in production. |
| `VISION_NSFW_SKIP_LYCHEE_CHECK`   | `false`          | Skip the Lychee connectivity check at startup.                            |
| `VISION_NSFW_PHOTOS_PATH`         | `/data/photos`   | Shared volume mount the service reads photo files from. Mount Lychee's `LYCHEE_UPLOADS` directory here, read-only. Requested `photo_path` values are validated to stay within this root. |

### Classification

| Variable                                | Default     | Description                                                                |
|----------------------------------------------|------------------|-----------------------------------------------------------------------------|
| `VISION_NSFW_PRESET`                    | _none_      | Load a named preset (`strict`, `moderation`, `nude_female`, `permissive`, `social_media`) as the service default. Explicit tier settings below override it; a per-request `preset` field overrides this entirely. |
| `VISION_NSFW_CONFIDENCE_THRESHOLD`      | `0.1`       | Global fallback minimum confidence (0.0–1.0) for any tier.                  |
| `VISION_NSFW_AREA_RATIO_THRESHOLD`      | `0.0`       | Global fallback minimum fraction of image area a detection must cover. `0.0` disables the filter. |
| `VISION_NSFW_DEBUG_DETECT_THRESHOLD`    | `0.0`       | Minimum confidence for a detection to be reported at all, in any tier or none (for debugging). |
| `VISION_NSFW_BLOCK` / `_REVIEW` / `_SENSITIVE` | _service defaults_ | JSON object configuring that tier's labels/thresholds, e.g. `VISION_NSFW_BLOCK='{"labels": [...], "confidence": 0.7}'`. Individual fields can also be set with `__` sub-keys, e.g. `VISION_NSFW_BLOCK__CONFIDENCE=0.7`. |
| `VISION_NSFW_<PRESET>__<TIER>__<FIELD>` | _none_      | Tune a specific preset in isolation (e.g. `VISION_NSFW_STRICT__BLOCK__CONFIDENCE=0.9`), so every preset is ready for per-request selection regardless of the service-level default. |

This service supports much finer-grained tuning (per-label thresholds, area-ratio filters, replacing a preset's label list) than is exposed here — see the service's own [configuration reference](https://github.com/LycheeOrg/Lychee-NSFW-Classification/blob/master/docs/3-reference/configuration.md) for the full set of options.

### Job queue

| Variable                       | Default     | Description                                                      |
|------------------------------------|------------------|---------------------------------------------------------------------|
| `VISION_NSFW_QUEUE_BACKEND`    | `database`  | `database` (SQLite) or `redis`.                                  |
| `VISION_NSFW_QUEUE_MAX_SIZE`   | `0`         | Maximum pending jobs. `0` = unlimited; beyond it, requests get `429 Too Many Requests`. |
| `VISION_NSFW_STORAGE_PATH`     | `/data/queue` | Directory for the SQLite queue database (`database` backend only). |
| `VISION_NSFW_REDIS_HOST`       | `localhost` | Redis host (`redis` backend only).                                |
| `VISION_NSFW_REDIS_PORT`       | `6379`      | Redis port.                                                        |
| `VISION_NSFW_REDIS_PASSWORD`   | _empty_     | Redis password.                                                    |
| `VISION_NSFW_REDIS_DB`         | `0`         | Redis logical database index.                                     |

### Concurrency & logging

| Variable                          | Default | Description                                                          |
|--------------------------------------|---------|---------------------------------------------------------------------------|
| `VISION_NSFW_THREAD_POOL_SIZE`    | `1`     | Threads for CPU-bound NudeNet inference, and number of queue workers. Only raise if your NudeNet build is confirmed thread-safe. |
| `VISION_NSFW_WORKERS`             | `1`     | Reported in the service's configuration, but the Docker image starts a single process whatever its value. Prefer more container replicas for throughput. |
| `VISION_NSFW_LOG_LEVEL`           | `info`  | `debug`, `info`, `warning`, `error`, or `critical`.                       |

### Docker example

Build the image from the service's repository with `docker build -t lychee-nsfw-classification .`, then:

```bash
docker run --rm \
  --env-file .env \
  -v /path/to/lychee/public/uploads:/data/photos:ro \
  -p 8000:8000 \
  lychee-nsfw-classification
```

The container exposes interactive API docs at `/docs` and a health check at `/api/nsfw/health` once running.
