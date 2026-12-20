---
title: Facial Recognition
description: Automatically detect, cluster, and organize photos by the people in them.
sidebar:
  order: 10
---

:::note
Facial recognition is **disabled by default**. It needs a separate service that you run next to Lychee: the heavy work never runs on your gallery server.
:::

Lychee can find the faces in your photos, group the ones that look alike, and, once you name them, let you browse every photo of a person, see who is in an album, and build [Person Albums](#person-albums) that gather the photos of one or several people.

:::caution[Legal notice]
Facial recognition processes biometric data, which is strictly regulated, or prohibited, in many places: under the EU GDPR, for example, it is "special category data" that needs an explicit legal basis, such as the consent of the people in your photos. **You are solely responsible for checking that using this feature is lawful where you are**, and for obtaining any consent it requires. Lychee shows a legal notice on the Face Clusters, Quick naming and Face Quality Review pages until an admin accepts it, which hides it for everyone (`ai_vision_face_recognition_warning`).
:::

## How it works

### Finding faces

The [Lychee-Facial-Recognition](https://github.com/LycheeOrg/Lychee-Facial-Recognition) service runs two models from the DeepFace library, on the processor (there is no graphics card support):

1. **RetinaFace** finds the faces in the photo. Each face gets a box, a **confidence** score, and a **sharpness** score (its *Laplacian variance*: higher is sharper). Faces below the confidence threshold (0.5) are dropped, and at most 10 faces per photo are kept, the most confident ones.
2. **ArcFace** turns each face into an **embedding**: a list of 512 numbers, a numerical fingerprint of the face. Two photos of the same person give close fingerprints; two different people give distant ones.

The embeddings stay in the service's own store. Lychee receives, for each face, its box, its scores and a small square crop (150 × 150 pixels), and keeps them with the photo.

### The scan, step by step

1. Lychee queues a scan job, which sends the service the **path of the original file**, relative to your uploads folder. The service reads the file from that folder, which must be shared with it (see [Self-hosting](#self-hosting-the-ai-vision-service)), and answers at once; the detection runs in its own queue.
2. When it is done, the service sends the faces back to Lychee, authenticated with the shared API key.
3. Lychee stores the faces and their crops.

Photos are scanned:

- **at upload**, as soon as facial recognition is on (not videos);
- **on demand**: the smiley button of the photo view (**Scan for faces**), the right-click menu of a photo, a selection or an album (**Scan for Faces**, **Scan Selected for Faces**), the smiley button of an album header (its own photos), or the command palette. Photos that already have a named face are skipped;
- **in bulk**: **Scan for faces** on the **Maintenance** page, for the photos never scanned or whose scan failed (or `php artisan lychee:scan-faces`).

Originals stored on S3 cannot be scanned, as the service reads the file from the shared folder; nor can formats the service cannot decode, such as HEIC. A scan that fails, or stays pending for more than 12 hours, can be started again with **Reset Face Scan Status** on the Maintenance page.

### Grouping faces: clustering

Naming faces one by one would be long. The service groups faces that look alike into **clusters**, so you can name a whole group at once:

- it compares the fingerprints of all the faces it holds, and puts in one cluster the faces closer than a distance called **eps** (`VISION_FACE_CLUSTER_EPS`); a face alone forms a cluster of one;
- it runs by itself when the service has finished a batch of scans, and an admin can run it again with **Run Clustering** (on the Face Clusters page or the Maintenance page).

The clustering is also how Lychee recognises people you already named: after each run, the unnamed faces of a cluster whose named faces all belong to the same person are **assigned to that person automatically**. New photos of people you know get named by themselves; a cluster that mixes several named people is left for you to sort out.

## Naming people

### In the photo view

<a href="/docs/img/features/face-overlay.webp" title="Open the full-size screenshot"><img src="/docs/img/features/face-overlay.webp" alt="A portrait of Nikola Tesla in the photo view: a blue box around his face, labelled Nikola Tesla." width="1440" height="810" loading="lazy" /></a>

Detected faces show as boxes: blue for a named person, yellow for **Unknown**. With the [SE](/docs/se/overview/), the label adds the person's age on the day the photo was taken.

- Press `Shift`+`F` to show or hide the boxes.
- **Click a box** to open **Assign face to person**: pick a person, or type a new name, and **Assign**. The dialog also shows the face's confidence and sharpness, and a **Dismiss** button.
- **Hold `Ctrl`** (`Cmd` on macOS): the boxes turn red; click one to dismiss that face at once (on a computer).

The photo's details (`i`) list the **People in this photo**, named or `???`; click one to assign it.

<a href="/docs/img/features/photo-faces.webp" title="Open the full-size screenshot"><img src="/docs/img/features/photo-faces.webp" alt="A group photo, the Solvay Conference of 1927, with a yellow Unknown box on each face, and the details panel listing the People in this photo as small round portraits marked ???." width="1440" height="810" loading="lazy" /></a>

### Face Clusters

Open **People**, then **Face Clusters**.

<a href="/docs/img/features/face-clusters.webp" title="Open the full-size screenshot"><img src="/docs/img/features/face-clusters.webp" alt="The Face Clusters page: cards of unnamed faces grouped by likeness, each with a few portraits, the number of faces, a Person name box, and the Assign, Dismiss and Name one by one buttons." width="1440" height="780" loading="lazy" /></a>

Each card is a cluster of unnamed faces, largest first:

- type a name in **Person name…** (an existing person or a new one) and **Assign**: every face of the cluster is named;
- **Dismiss** the cluster when it is not worth naming (strangers in a crowd, statues, faces on posters); the confirmation toast lets you undo;
- **Name one by one** opens [Quick naming](#quick-naming) on this cluster;
- click a card to review its faces one by one, and **Remove from cluster** those that do not belong.

Only faces on photos you can open are listed.

### Quick naming

<a href="/docs/img/features/face-quick-naming.webp" title="Open the full-size screenshot"><img src="/docs/img/features/face-quick-naming.webp" alt="Quick naming: the group photo with one face highlighted, the face's crop and sharpness on the right, a Type a name box, and the Previous, Discard and Skip buttons with their keys under them." width="1440" height="810" loading="lazy" /></a>

One face at a time, with the name box ready: type the name and press `Enter` to move to the next face. When the service has a likely match, it is offered as **Suggested**, and `Enter` accepts it. `Shift`+`Enter` creates a new person, `→` skips, `←` goes back, and `Backspace` then `Space` on an empty box discards the face. Faces come cluster by cluster, the largest first. See [Keyboard Shortcuts](/docs/usage/keyboard/#face-quick-naming).

Admins see every unnamed face; other users only the faces on their own photos. **Maximum faces per quick naming batch** (500) sets the length of a batch.

### Face Quality Review

For admins, from the **People** page or the admin dashboard: every face, the worst first, with its **Confidence** and **Blur Score** (its sharpness). Dismiss the low-quality detections in bulk, assign several faces at once, or bring dismissed faces back (**Reactivate selected**).

## People

<a href="/docs/img/features/people.webp" title="Open the full-size screenshot"><img src="/docs/img/features/people.webp" alt="The People page: four people, Amelia Earhart, Frederick Douglass, Marie Curie and Nikola Tesla, each with a portrait and 5 photos; the Quick naming, Face Quality Review and Face Clusters buttons at the top." width="920" height="260" loading="lazy" /></a>

**People**, in the left menu, lists everyone you named, with their number of photos. There is no button to create a person: a person is created the first time you name a face. Right-click a person to **Toggle visibility**, **Assign to user** (link the person to an account), or **Delete**.

<a href="/docs/img/features/person.webp" title="Open the full-size screenshot"><img src="/docs/img/features/person.webp" alt="The page of Marie Curie: her portrait, 5 photos and 5 faces, Add birthdate, the buttons to select faces, merge, toggle visibility and delete, and her five photos." width="1440" height="380" loading="lazy" /></a>

A person's page shows all their photos you can open. There:

- click the name to rename the person;
- **Merge person** moves all their faces to another person, and deletes this one: for the same person named twice;
- **Select faces** then **Unassign selected** takes faces away from the person; the **×** of a photo does the same for that photo;
- **Toggle visibility**, and **Delete** (which unassigns and dismisses all their faces);
- **Add birthdate** <span class="se-tag">SE</span>: a date or a year, to show the person's age on each photo. Birthdates and ages are shown to admins and to the person's own account, and to other signed-in users only if allowed by **Show birthdates of people to logged-in users** and **Show ages of people to logged-in users**, and by the person's own **Hide birthdate from other users** and **Hide age from other users**. Visitors never see them.

A person whose last face is dismissed or deleted is deleted too.

### In albums

<a href="/docs/img/features/album-people.webp" title="Open the full-size screenshot"><img src="/docs/img/features/album-people.webp" alt="The header of the Portraits album: 4 people detected, and the four people with their portraits and number of photos." width="1440" height="234" loading="lazy" /></a>

An album's header shows **N people detected**: open it to see who is in the album's photos, and click someone to show only their photos.

### Visible and hidden people

**Toggle visibility** hides a person (badge **Hidden**) from everyone but the admins and the person's own account: from the People page, their page, the albums' people, the labels of the boxes (counted as "hidden for privacy"), the suggestions, and Person Albums. Only an admin or the person's own account can change it. **Default searchability for new persons** sets the visibility of new people.

### Person Albums

A Person Album gathers every photo with one or several people (all of them, or any of them), the way [tag albums](/docs/features/tagging/#tag-albums) gather tags: **Add**, then **New Person Album**. It shows the photos its viewer may open, unless `PA_override_visibility` is on; hidden people are left out unless `PA_override_searchability` is on, and sensitive photos while `hide_nsfw_in_person_albums` is on.

### Finding yourself

**Find me in photos**, on your profile page: upload or take a selfie, and Lychee links you to the person who looks most like it, if the match is good enough (`ai_vision_face_selfie_confidence_threshold`, 0.8) and that person is already named. The selfie is never stored. Once linked, you can always open your own person page, and see your birthdate and age.

A person can be linked to one account, and an account to one person. Users can link themselves only while **Allow users to claim their person** is on; admins can link anyone with **Assign to user**.

## Who sees what: permission modes

**Permission mode for facial recognition features** (`ai_vision_face_permission_mode`) decides who sees faces and names, and who may name them. Admins can do everything in every mode.

| | `public` | `private` | `privacy-preserving` | `restricted` (default) |
|---|---|---|---|---|
| **People** page | everyone, visitors included | signed-in users | admins | admins |
| A person's page | as the People page; the person's own account always | as the People page; own account always | admins and the person's own account | admins |
| Boxes and names on a photo | whoever can see the photo | signed-in users | those who may edit the photo | those who may edit the photo |
| People of an album | whoever can open the album | signed-in users | the album's owner | the album's owner |
| Name faces, create, rename and merge people | signed-in users | signed-in users | admins (faces: those who may edit the photo) | admins |
| Face Clusters, Quick naming | signed-in users | signed-in users | admins | admins |
| Scan a photo | signed-in users | signed-in users | those who may edit it | those who may edit it |
| Dismiss a face | the photo's owner | the photo's owner | the photo's owner | the photo's owner |
| Link yourself to a person | signed-in users, if allowed | same | same | same |

In practice:

- **public**: a family or community gallery where everyone may know who is who. Visitors see names on the photos they can open.
- **private**: the same, for signed-in users only. Every user can name and merge people, on any photo.
- **privacy-preserving**: people pages are for admins; users see and name the faces on their own photos only.
- **restricted**: everything about people stays with the admins; users who may edit a photo see its boxes and can scan it.

The **People** entry shows in the left menu for every signed-in user; in the last two modes, users who are not admins find it empty.

:::caution
Some information is not limited by what the viewer may open: the number of photos of a person counts the whole library, and their portrait may come from a photo the viewer cannot open. Face crops are plain image files of your uploads folder, protected only by their unguessable address.
:::

## Your data

| What | Where |
|---|---|
| Fingerprints (embeddings) | in the service's store only: never in Lychee, never sent outside your servers |
| Face boxes, scores, assignments | Lychee's database |
| Face crops | Lychee's uploads folder, `faces/`; the service keeps a copy too |
| People: name, linked account, visibility, birthdate | Lychee's database |

When things are removed:

| Action | Effect |
|---|---|
| Dismiss a face | It is unassigned and hidden from naming; its crop and fingerprint stay, and it still counts in clustering. |
| Delete a person | Their faces are unassigned and dismissed; Person Albums lose them. |
| Delete a photo | When it is purged from the trash, its faces are deleted, and the service is asked to delete their fingerprints. Lychee keeps the crop images. |
| **Destroy Dismissed Faces** (Maintenance) | Deletes the dismissed faces for good, with their crops in Lychee and their fingerprints in the service. |
| **Purge Orphan Face Embeddings** (Maintenance) | Deletes from the service the fingerprints of faces Lychee no longer has. |
| **Sync Face Embeddings** (Maintenance) | Shown when Lychee and the service count different numbers of faces; updates Lychee's faces from the service. |

To remove someone from your gallery: delete their person, then **Destroy Dismissed Faces**.

## Set it up

1. Run the recognition service next to Lychee, with your uploads folder shared with it: see [Self-hosting](#self-hosting-the-ai-vision-service).
2. In Lychee's `.env`, set `AI_VISION_ENABLED=true`, `V8_ENABLED=true`, the service's address `AI_VISION_FACE_URL` and the shared key `AI_VISION_FACE_API_KEY`: see [AI Vision](/docs/getting-started/configuration/#ai-vision-facial-recognition--nsfw-classification). A queue worker must be running.
3. In **Settings → AI Vision**, turn on **Enable AI Vision features** and **Enable facial recognition**, and choose the **permission mode**.
4. Scan a photo with faces, and check that its boxes appear. Then scan your library with **Scan for faces** on the Maintenance page, and start naming in **Face Clusters**.

## Tuning

These are settings of the recognition service, in its `.env`; restart it after changing them. Changes apply to the next scans or the next clustering only.

| To… | Change |
|---|---|
| catch more faces (small, turned away) | lower `VISION_FACE_DETECTION_THRESHOLD` (0.5): more faces, and more false ones |
| drop tiny faces in the background | set `VISION_FACE_MIN_FACE_SIZE_PIXELS`, for example `40` |
| drop blurry faces | raise `VISION_FACE_BLUR_THRESHOLD` (0.5, which drops almost nothing), for example to `100` |
| keep more faces in group photos | raise `VISION_FACE_MAX_FACES_PER_PHOTO` (10) |
| stop different people from being grouped together | lower `VISION_FACE_CLUSTER_EPS`, then **Run Clustering** |
| join clusters of the same person | raise `VISION_FACE_CLUSTER_EPS`, then **Run Clustering** |

The code's default for `VISION_FACE_CLUSTER_EPS` is 0.3; the service's example `docker-compose.yml` sets 0.6. As every face joins a cluster and clusters can chain from face to face, a high value can merge different people: if clusters mix people, lower it.

## Settings

In **Settings → AI Vision**:

| Setting | Label | Default |
|---|---|---|
| `ai_vision_enabled` | Enable AI Vision features (also needed for sensitive content detection) | off |
| `ai_vision_face_enabled` | Enable facial recognition | off |
| `ai_vision_face_permission_mode` | Permission mode for facial recognition features: see [above](#who-sees-what-permission-modes) | `restricted` |
| `ai_vision_face_overlay_enabled` | Enable face overlay on photos | on |
| `ai_vision_face_overlay_default_visibility` | Default visibility of face overlay when viewing a photo (`visible` or `hidden`; `Shift`+`F` toggles) | `visible` |
| `ai_vision_face_recognition_warning` | Show face recognition legal warning | on |
| `ai_vision_face_selfie_confidence_threshold` | Minimum confidence threshold for selfie-based person claim (expert) | `0.8` |
| `ai_vision_face_person_is_searchable_default` | Default searchability for new persons (expert) | on |
| `ai_vision_face_allow_user_claim` | Allow users to claim their person (expert) | on |
| `ai_vision_face_queue_limit` | Maximum faces per quick naming batch (expert) | `500` |
| `ai_vision_face_birthdate_display_enabled` <span class="se-tag">SE</span> | Show birthdates of people to logged-in users | off |
| `ai_vision_face_age_display_enabled` <span class="se-tag">SE</span> | Show ages of people to logged-in users | on |

In **Settings → Smart & Featured Albums**: `PA_override_visibility` and `PA_override_searchability` (both off, expert) for Person Albums; and `hide_nsfw_in_person_albums` (on) in **Settings → Sensitive**.

## Self-hosting the AI Vision service

Facial recognition requires running the [Lychee-Facial-Recognition](https://github.com/LycheeOrg/Lychee-Facial-Recognition) service (FastAPI + DeepFace) alongside Lychee, then pointing Lychee at it via the `AI_VISION_FACE_URL` and `AI_VISION_FACE_API_KEY` environment variables — see [AI Vision](/docs/getting-started/configuration/#ai-vision-facial-recognition--nsfw-classification) in the configuration reference. **Settings → Diagnostics** reports whether the service answers.

The service is configured independently, via its own `.env` file (copy `.env.example` to `.env`). All of its variables are prefixed `VISION_FACE_`; missing required variables produce a formatted error at startup instead of a raw traceback.

### Required

| Variable                       | Description                                                                  |
|----------------------------------|------------------------------------------------------------------------------|
| `VISION_FACE_LYCHEE_API_URL`   | Lychee base URL used for callbacks (no trailing slash).                     |
| `VISION_FACE_API_KEY`          | Shared API key — validated on inbound requests from Lychee and sent on outbound callbacks. Must match `AI_VISION_FACE_API_KEY` in Lychee's own `.env`. |

### Connection

| Variable                          | Default | Description                                                          |
|--------------------------------------|---------|---------------------------------------------------------------------------|
| `VISION_FACE_VERIFY_SSL`          | `true`  | Verify SSL certificates on Lychee callbacks. Set to `false` for self-signed certs. |
| `VISION_FACE_SKIP_LYCHEE_CHECK`   | `false` | Skip the Lychee connectivity check at startup (useful for local dev).     |

### Model

| Variable                         | Default            | Description                                                              |
|--------------------------------------|------------------------|-------------------------------------------------------------------------|
| `VISION_FACE_MODEL_NAME`         | `ArcFace`           | DeepFace recognition model. The store expects 512-number fingerprints: keep `ArcFace`, or use `Facenet512`. The models run on the processor only. |
| `VISION_FACE_DETECTOR_BACKEND`   | `retinaface`        | DeepFace detector backend. `retinaface` is the only backend that works with the service's current dependencies. |
| `VISION_FACE_MODEL_ROOT`         | `/root/.deepface`   | Root directory for DeepFace model weights (`DEEPFACE_HOME`).            |

### Detection & matching

| Variable                            | Default | Description                                                            |
|------------------------------------------|---------|--------------------------------------------------------------------------|
| `VISION_FACE_DETECTION_THRESHOLD`   | `0.5`   | Bounding-box confidence filter.                                         |
| `VISION_FACE_MATCH_THRESHOLD`       | `0.5`   | Cosine-similarity cutoff for selfie matching and suggestions.           |
| `VISION_FACE_RESCAN_IOU_THRESHOLD`  | `0.5`   | Not used. The overlap that lets a face found by a new scan keep its person is Lychee's `AI_VISION_FACE_RESCAN_IOU_THRESHOLD` (0.3). |
| `VISION_FACE_MAX_FACES_PER_PHOTO`   | `10`    | Maximum faces included in a callback payload.                           |
| `VISION_FACE_MIN_FACE_SIZE_PIXELS`  | `0`     | Minimum face size in pixels; `0` disables this filter.                  |
| `VISION_FACE_BLUR_THRESHOLD`        | `0.5`   | Sharpness (Laplacian variance) threshold; faces below it are discarded. `0.5` discards almost nothing; 50 to 200 drops blurry faces. |
| `VISION_FACE_CLUSTER_EPS`           | `0.3`   | DBSCAN epsilon (max cosine distance) used for face clustering. The service's example `docker-compose.yml` sets `0.6`. |
| `VISION_FACE_AUTO_DISPATCH_DBSCAN`  | `true`  | Start a clustering job automatically once the last queued detection job is done. |

### Storage

| Variable                      | Default              | Description                                                  |
|------------------------------------|---------------------------|---------------------------------------------------------------|
| `VISION_FACE_STORAGE_BACKEND` | `sqlite`              | `sqlite` or `pgvector`.                                      |
| `VISION_FACE_STORAGE_PATH`    | `/data/embeddings`    | SQLite database directory.                                   |
| `VISION_FACE_PG_HOST`         | `localhost`           | PostgreSQL host (`pgvector` backend only).                   |
| `VISION_FACE_PG_PORT`         | `5432`                | PostgreSQL port.                                              |
| `VISION_FACE_PG_DATABASE`     | `ai_vision`           | PostgreSQL database.                                          |
| `VISION_FACE_PG_USER`         | `ai_vision`           | PostgreSQL user.                                               |
| `VISION_FACE_PG_PASSWORD`     | _empty_               | PostgreSQL password.                                          |
| `VISION_FACE_PHOTOS_PATH`     | `/data/photos`        | Shared volume mount where the service reads photo files from. Mount Lychee's `LYCHEE_UPLOADS` directory here, read-only. Originals must be on this local folder: photos stored on S3 cannot be scanned. |

### Job queue

Detection and clustering jobs are processed asynchronously via a persistent queue shared across all worker processes. Requests that arrive when the queue is full receive `429 Too Many Requests`.

| Variable                      | Default     | Description                                                  |
|------------------------------------|------------------|---------------------------------------------------------------|
| `VISION_FACE_QUEUE_BACKEND`   | `database`  | `database` (uses `VISION_FACE_STORAGE_BACKEND`) or `redis`.  |
| `VISION_FACE_QUEUE_MAX_SIZE`  | `0`         | Maximum number of pending jobs; `0` means no limit.           |
| `VISION_FACE_REDIS_HOST`      | `localhost` | Redis host (`redis` backend only).                            |
| `VISION_FACE_REDIS_PORT`      | `6379`      | Redis port.                                                   |
| `VISION_FACE_REDIS_PASSWORD`  | _empty_     | Redis password.                                                |
| `VISION_FACE_REDIS_DB`        | `0`         | Redis logical database index.                                  |

### Concurrency

| Variable                          | Default | Description                                                          |
|--------------------------------------|---------|---------------------------------------------------------------------------|
| `VISION_FACE_THREAD_POOL_SIZE`    | `1`     | Inference threads; also sets the number of queue worker tasks.            |
| `VISION_FACE_WORKERS`             | `1`     | Uvicorn worker processes.                                                  |
| `VISION_FACE_LOG_LEVEL`           | `info`  | Log level (`debug`, `info`, `warning`, `error`, `critical`).               |

### Docker example

```bash
docker run --rm \
  --env-file .env \
  -v /path/to/lychee/public/uploads:/data/photos:ro \
  -v ai-vision-embeddings:/data/embeddings \
  -p 8000:8000 \
  lychee-ai-vision
```

This runs an image built locally (`make docker-build`). A prebuilt image is also published as `ghcr.io/lycheeorg/lychee-facial-recognition` (`latest` for releases, `edge` for the `master` branch); the repository's `docker-compose.yml` shows a full setup, with the API key passed as a Docker secret.

The container exposes interactive API docs at `/docs` and a health check at `/health` once running.

## Command-line tools

| Command                                  | Description                                                                 |
|---------------------------------------------|----------------------------------------------------------------------------------|
| `php artisan lychee:scan-faces`          | Enqueue all never-scanned photos for face detection. Use `--album={id}` to limit to the direct photos of one album. (The Maintenance card also takes failed scans.) |
| `php artisan lychee:rescan-failed-faces` | Re-enqueue photos whose scan previously failed. Add `--stuck-pending` (with `--older-than=<minutes>`, default 60) to also reset scans stuck in "pending" back to unscanned. |

## Troubleshooting

**Facial recognition options don't appear in Settings:**
- Check that `ai_vision_enabled` and `ai_vision_face_enabled` are both turned on. Facial recognition is disabled by default and requires both.

**Diagnostics reports the AI Vision service as unreachable:**
- Verify `AI_VISION_FACE_URL` and `AI_VISION_FACE_API_KEY` are set in Lychee's `.env` and match the `VISION_FACE_API_KEY` configured on the microservice side.
- Confirm the microservice container is running and reachable from Lychee (`docker-compose logs` on the facial-recognition service, or check its `/health` endpoint).
- If Lychee and the microservice are on different hosts/networks, make sure firewalls and Docker networks allow the connection.

**Photos are never scanned / stay stuck on "pending":**
- Confirm a Lychee queue worker is running — face scans are processed asynchronously like other jobs.
- Run **Reset Face Scan Status** on the Maintenance page (failed scans, and scans pending for more than 12 hours), or `php artisan lychee:rescan-failed-faces --stuck-pending` to reset scans stuck in "pending" for longer than `--older-than` minutes (default 60).
- `V8_ENABLED=true` must be set in Lychee's `.env`: without it, the service's answers are refused and scans stay pending.
- Check the microservice logs for `429 Too Many Requests`, which means its job queue is full (only possible when `VISION_FACE_QUEUE_MAX_SIZE` is set above `0`); either wait for it to drain or increase the limit.

**Some faces in a photo are detected but others are missed:**
- Check `VISION_FACE_DETECTION_THRESHOLD` (default `0.5`) on the microservice — faces below this confidence are dropped; lower it to catch more faces at the cost of more false positives.
- Small, angled, or partially occluded faces are the most likely to be missed. `VISION_FACE_MIN_FACE_SIZE_PIXELS` (default `0`, i.e. no filter) can be raising the bar further if set above zero — make sure it isn't filtering out legitimately small faces.
- Blurry faces are discarded below `VISION_FACE_BLUR_THRESHOLD` (default `0.5`, Laplacian variance, which discards almost nothing). If you raised it to drop blurry faces and sharp-enough faces are now rejected, lower it again.
- `VISION_FACE_MAX_FACES_PER_PHOTO` (default `10`) caps how many faces are returned per photo; group photos with more people than this will only have the top matches included.

**Clustering groups unrelated faces together, or fails to group similar faces:**
- Clustering is controlled by `VISION_FACE_CLUSTER_EPS` (default `0.3`), the DBSCAN epsilon (maximum cosine distance) allowed within a cluster. Lower it if dissimilar people are being grouped together; raise it if the same person is being split across multiple clusters. Every face joins a cluster, and clusters chain from face to face, so a high value merges people quickly.
- To apply a new value: update `VISION_FACE_CLUSTER_EPS` in the microservice's `.env`, restart the microservice so it picks up the change, then run **Run Clustering** (Face Clusters page, or the Maintenance page) in Lychee. This re-clusters every face with the new epsilon; repeat with a different value if the result still isn't right.
- The `VISION_FACE_MODEL_NAME` (default `ArcFace`) recognition model determines embedding quality — a different model may produce more consistent embeddings for your photo set, but changing it does not retroactively update existing embeddings.
- Poor detections (blurry, low-confidence, or partial faces — see above) produce noisy embeddings that cluster poorly; fixing detection quality often improves clustering as a side effect.
- Clusters are computed from every face, named or not; the Face Clusters page only shows their unnamed faces. Named faces in a cluster are what lets Lychee name the others automatically.

**Faces are detected but nothing shows up when opening a photo:**
- Press `Shift`+`F` to toggle overlay visibility — they may just be hidden.
- Check `ai_vision_face_overlay_enabled` and `ai_vision_face_overlay_default_visibility`.
- Overlays and the People page are gated by `ai_vision_face_permission_mode` — see [Who sees what](#who-sees-what-permission-modes); as an ordinary user you may simply lack the rights to view them.
- Faces of people set to **Hidden** are not shown to other users: the photo counts them as hidden for privacy.

**Selfie claim doesn't match the right person:**
- The match confidence must exceed `ai_vision_face_selfie_confidence_threshold` (default `0.8`). Lower it if legitimate matches are being rejected, or raise it if false positives occur.
- Only the single closest face counts, and it must already be named: name more faces of the person, from different photos, to give the selfie a better chance.

**The microservice fails to start:**
- Missing required environment variables (`VISION_FACE_LYCHEE_API_URL`, `VISION_FACE_API_KEY`) produce a formatted error at startup — check the container logs for which variable is missing.
- If using self-signed certificates for the Lychee callback URL, set `VISION_FACE_VERIFY_SSL=false`.
- For local development without a reachable Lychee instance, set `VISION_FACE_SKIP_LYCHEE_CHECK=true`.
