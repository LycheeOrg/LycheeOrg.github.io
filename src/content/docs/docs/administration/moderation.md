---
title: Moderation
description: Approve the photos held for review, follow what happened to them, and moderate comments.
sidebar:
  order: 2
---

The **Moderation** page is where admins review what others put in the gallery before it goes public: photos from users you do not trust yet, photos held by [sensitive content detection](/docs/se/nsfw-classification/), and, with Lychee Pro, the [comments](/docs/se/comments/). Open it from the left menu, or the **Moderation** tile of the [admin dashboard](/docs/administration/dashboard/).

## Which photos are held

Every upload follows the **upload trust level** of the person who uploads it:

- admins are always trusted;
- each user has their own level, set in the **Upload trust level** field of their user dialog (**Users** page); new users get **Default upload trust level assigned to newly created users.** (**Settings → Users Management**, `trusted` by default);
- visitors uploading into an album that [allows it](/docs/se/uploads/#guest-uploads) get **Upload trust level applied to anonymous (guest) uploads.** <span class="se-tag">SE</span>, `check` by default.

| Level | Uploads |
|---|---|
| **Trusted** | Visible at once. |
| **Check** | Held: only their owner and the admins see them, until an admin approves them. |
| **Monitor** <span class="se-tag">SE</span> | Visible at once; [sensitive content detection](/docs/se/nsfw-classification/) can hold them, depending on what it finds. |
| **Trust but Verify** <span class="se-tag">SE</span> | Visible at once; detection holds them only for its most serious findings, depending on its settings. |

The **Users** page shows each user's level with a shield icon.

## Pending

<a href="/docs/img/administration/moderation-pending.webp" title="Open the full-size screenshot"><img src="/docs/img/administration/moderation-pending.webp" alt="The Pending tab of the Moderation page: two photos uploaded by tom into his album Weekend in the Woods, each with its thumbnail, title, owner, album, upload date, an approve button and a delete button." width="990" height="400" loading="lazy" /></a>

The photos waiting for review, newest first: thumbnail (click it to see the photo full screen), title, owner, album, upload date, and an **NSFW Review** badge when sensitive content detection asked for a review. The list loads more as you scroll.

- The check mark **approves** a photo: it becomes visible like any other. A photo held by detection is released, and its albums are marked sensitive if the detection's settings say so.
- The bin **deletes** a photo, after you confirm: it is removed from **every** album it is in, not only the one shown, and this cannot be undone.
- Tick several photos, or all of them with the box at the top, then **Approve Selected** or **Delete Selected**.

Admins can also approve a photo where it is: right-click it in its album and choose **Approve** (or **Approve Selected** for a selection).

## History

<a href="/docs/img/administration/moderation-history.webp" title="Open the full-size screenshot"><img src="/docs/img/administration/moderation-history.webp" alt="The History tab: IMG_2043 by tom, Held at upload, then Approved by admin; IMG_2042 and IMG_2041, Held at upload; each with its date." width="990" height="500" loading="lazy" /></a>

What happened to each photo, newest first: **Held** or **Approved**, and **By** whom: **Upload** (held because of the uploader's trust level), **NSFW scan**, or the admin who approved it. History is kept as long as the photo exists.

Admins also find a photo's moderation history in its details (`i` in the photo view), section **Moderation**, with **Show all** for the full list.

## Comments

<span class="pro-tag">Pro</span> The **Comments** tab lists every comment of every album, newest first, to delete the ones that do not belong. See [Comments](/docs/se/comments/#moderation).

## Settings

In **Settings → Users Management**:

| Setting | Default | |
|---|---|---|
| **Delete from the moderation queue without asking first** | off | Skips the confirmation when deleting from the Pending tab. |
| **Record moderation events made by the system** | on | Writes the holds made at upload and by detection to the history. |
| **Record approvals in the moderation history** | on | Writes the approvals to the history. |
| **Record holds caused by NSFW findings** <span class="se-tag">SE</span> | on | Writes the holds made by sensitive content detection. |
