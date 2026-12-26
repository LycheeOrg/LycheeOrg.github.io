---
title: Comments
description: Comments on albums and photos in Lychee Pro, from signed-in users and, if you allow it, visitors.
sidebar:
  order: 5
  badge:
    text: Pro
    variant: caution
---

With comments, an album becomes a conversation: a client tells you which photos to print, family members share a memory, and you answer. Comments belong to an album, and each one can be about one of its photos. They need the version 8 interface.

<a href="/docs/img/se/comments-album.webp" title="Open the full-size screenshot"><img src="/docs/img/se/comments-album.webp" alt="An album with its comment column open on the left: the studio and the client Claire (guest) exchange messages, some about a photo, shown with its thumbnail; a box to write a comment at the bottom." width="1440" height="810" loading="lazy" /></a>

## Turn comments on

Comments are on in two places: for the installation, then for each album.

1. In **Settings → Pro**, turn on **Enable album comments**. To let visitors who are not signed in comment too, also turn on **Allow guests to comment**.
2. In each album, open **Album Settings** (the cog), section **About Album**, and set **Comments** to **Enabled**. For visitors, set **Guest comments** to **Enabled** as well.

Albums left on **Default** follow **Comments on by default** and **Guest comments on by default**, in the same Settings: turn those on to open every album to comments at once.

Turning **Enable album comments** off hides all comments and closes them, but keeps them.

## Who can comment

In an album that takes comments:

| | Visitors | Signed-in users who can open the album | Administrators |
|---|---|---|---|
| Read and write comments | Only if the album takes guest comments | Yes | Yes |
| Edit their own comment | No | For 10 minutes | For 10 minutes |
| Delete their own comment | No | For 10 minutes | Always |
| Delete the comments of others | No | No, not even the owner of the album | Yes |

- Whoever can read the comments can also write some: there is no separate permission in the [sharing](/docs/usage/sharing/#share-with-users) options.
- Visitors type a name, shown with **(guest)** after it, and can post five comments per ten minutes. In an album that does not take guest comments, they do not see the comments of others either.
- The owner of an album, and the users who can edit it, choose whether it takes comments. Turning comments on for the installation is up to an administrator.
- Smart albums and tag albums take no comments.

## Read and write

- **In an album**: the **Comments** button of the album header (a speech bubble) opens the comment column. It lists every comment of the album, those about a photo with its thumbnail: click it to open the photo. **Only comments without a photo** hides the latter. **Reply** on a comment about a photo writes about the same photo.
- **On a photo**: the **Comments on this photo** button of the photo view opens the photo's comments; on a phone they take the whole screen.
- **With the keyboard**: `c` shows or hides the comments.

Write in **Write a comment…** and click **Send**. Older comments load with **Show older comments**.

<a href="/docs/img/se/comments-guest.webp" title="Open the full-size screenshot"><img src="/docs/img/se/comments-guest.webp" alt="A visitor's view of a photo with its comments open: the visitor has signed their comment Claire and asked for a black-and-white version; the name and comment boxes are under it." width="1440" height="810" loading="lazy" /></a>

You can edit or delete your own comment for **10 minutes** after posting it; edited comments are marked **(edited)**. Visitors cannot edit or delete theirs. Admins can delete any comment: **Select comments**, tick them, **Delete selected**.

Moving a photo to another album keeps the comments about it in the first album, without the link to the photo. Merging albums moves their comments to the album they are merged into.

## Moderation

Admins find every comment of every album on the **Moderation** page (left menu, or the admin dashboard), tab **Comments**, newest first:

<a href="/docs/img/se/comments-moderation.webp" title="Open the full-size screenshot"><img src="/docs/img/se/comments-moderation.webp" alt="The Comments tab of the Moderation page: three comments with their date, album, photo thumbnail, author (Demo Studio, Claire (guest)) and text, and the Delete selected button." width="1000" height="310" loading="lazy" /></a>

Click a row to select it, Shift-click to select a range, then **Delete selected**. Clicking an album shows only its comments; **All albums** shows them all again.

## Names

Comments show the author's display name or, to signed-in readers, their username. Display names come from [LDAP](/docs/getting-started/configuration/#ldap); without one, visitors see the author as "User".

## Settings

In **Settings → Pro**:

| Setting | Default | |
|---|---|---|
| **Enable album comments** | off | Comments for the installation. Albums still need theirs turned on. |
| **Comments on by default** | off | Albums left on Default take comments. |
| **Allow guests to comment** | off | Visitors who are not signed in may comment, under a name they type. |
| **Guest comments on by default** | off | Albums left on Default take guest comments. |
