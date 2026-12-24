---
title: Content Credentials
description: Lychee checks the C2PA Content Credentials of your photos at upload, and shows who signed them, how they were made and whether AI was used.
sidebar:
  order: 11
---

Some cameras, editing programs and AI image generators sign the files they make with **Content Credentials**, also known as C2PA: a signed record of where a file comes from and how it was edited. Lychee checks this record when a photo is uploaded, and shows the result in the photo view.

Content Credentials are available in every edition. They are shown in the version 8 interface.

## Who can see them

An administrator chooses with **Who sees Content Credentials**, in **Settings → Image Processing**:

| Value | Who sees them |
|---|---|
| `guest` | Everyone who can open the album |
| `authenticated` | Signed-in users who can open the album |
| `owner` (default) | The owner of the album; in smart albums and *Unsorted*, the owner of the photo |
| `admin` | Administrators only |

Administrators always see them. Credentials can name a person or a device: think about it before you choose `guest`.

:::note
Whatever the value, the data Lychee sends to anyone viewing a photo says whether its file carries credentials. What they contain, and the result of the check, only go to the people above.
:::

## In the photo view

A badge appears in the header of photos that carry credentials. Click it for the summary; the **About** panel (`i`) shows it too, under **Content Credentials**.

<img src="/docs/img/features/content-credentials.webp" alt="The amber badge in the header of a photo, and its summary: Valid, signer not recognised. Signed by Demo Studio, source Camera capture, action Created, no ingredients, and the date of the check." width="540" height="390" loading="lazy" />

| Result | Badge | Meaning |
|---|---|---|
| **Trusted** | green | The credentials are intact, and the signer is on the official C2PA trust list. |
| **Trusted (legacy list)** | teal | The same, with a signer on the interim trust list that was frozen in 2026. |
| **Valid, signer not recognised** | amber | The credentials are intact, but the signer is on no trust list. |
| **Invalid** | red | The credentials do not match the file. |

The summary also gives, when the file has them: who signed it and when, the camera or software that produced it, the source (**Camera capture**, **Generated with AI**…), the edits made, and the number of files it was made from (**Ingredients**).

<img src="/docs/img/features/content-credentials-about.webp" alt="The Content Credentials section at the end of the About panel, with the same summary." width="400" height="258" loading="lazy" />

Photos without credentials show no badge. Nor do files that only link to credentials stored elsewhere: Lychee does not fetch those.

### What the result does not say

- **Trusted** means that the signature is genuine, not that the picture tells the truth.
- **Invalid** does not prove bad intent: many programs edit a file without updating its credentials.
- No badge does not mean that a photo was made without AI: most files carry no credentials.

Lychee never refuses an upload because of its credentials.

### Files changed by Lychee

The check is made on the file as you uploaded it. When Lychee rewrites the file afterwards, for example to rotate it, [resize it](/docs/se/uploads/#auto-resize-originals) or write metadata into it, the result stays and the summary says so: the file you download no longer carries credentials that can be verified.

## Install c2patool

Lychee uses [c2patool](https://github.com/contentauth/c2pa-rs/releases), the command-line tool of the Content Authenticity Initiative. The official Docker images include it.

On a [manual installation](/docs/getting-started/manual-installation/):

1. Download `c2patool` and put it in the `PATH` of the server, or give its location in `c2patool_path`.
2. If Lychee had already looked for it, set `has_c2patool` back to `2` so that it looks again.

Both settings are in **Settings → Image Processing**, with Expert Mode on. The **Diagnostics** page tells administrators which version is in use, or warns that the tool is missing. Without it, nothing is checked and everything else works as usual.

## Photos uploaded before

Administrators can check the photos already in the library, with **Check photos** on the **Content Credentials** card of the [Maintenance](/docs/administration/dashboard/#maintenance) page. **Retry failed** tries again the files that could not be checked.

From the command line:

```bash
php artisan lychee:validate_c2pa            # photos never checked
php artisan lychee:validate_c2pa --retry    # photos that could not be checked
php artisan lychee:validate_c2pa --recheck  # photos checked with an older trust list
```

Without a queue worker, each run checks one batch of photos; add a number to check more, as in `lychee:validate_c2pa 10`. With a worker, all of them are queued.

These checks read the stored file, not the upload, and the summary says so. When such a file is **Invalid**, Lychee cannot tell whether it was changed before or after it was uploaded.

## Trust lists

Lychee comes with the trust lists and downloads the official ones from GitHub once a week, if [Laravel's task scheduler](https://laravel.com/docs/scheduling#running-the-scheduler) runs on your server. Turn off **Refresh the C2PA trust lists** to stop the downloads: the last lists stay in use. To refresh them by hand:

```bash
php artisan lychee:c2pa_trust_refresh
```

Then run `lychee:validate_c2pa --recheck` to apply them to photos already checked. Nothing in an uploaded photo can make Lychee contact another server.

## Settings

In **Settings → Image Processing**:

| Setting | Default | |
|---|---|---|
| **Validate Content Credentials** | on | Off: new photos are not checked, and nobody sees credentials, administrators included. Past results are kept. |
| **Who sees Content Credentials** | owner | See [Who can see them](#who-can-see-them). |
| **Refresh the C2PA trust lists** | on | Download the official lists every week. |

To download the lists from a mirror, or give the check more time, see the [environment options](/docs/getting-started/configuration/#content-credentials-c2pa).
