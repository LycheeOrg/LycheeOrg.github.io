---
title: Sharing
description: Make an album public, protect it with a password, share it by link or QR code, or give other users access to it.
sidebar:
  order: 4
---

Every album you create is private. You open it to others in two ways, which can be combined:

- to **visitors**, people who are not signed in: the album becomes public, with or without a password ([Who can see an album](#who-can-see-an-album));
- to **users** of your Lychee: you choose who, and what each of them may do ([Share with users](#share-with-users)).

## Who can see an album

Open the album, click **Album Settings** (the cog) and go to **Visibility**. Each switch takes effect at once.

<a href="/docs/img/usage/album-visibility.webp" title="Open the full-size screenshot"><img src="/docs/img/usage/album-visibility.webp" alt="The Visibility section of the album settings: Public, Original, Hidden, Downloadable, Allow uploads, Visitors may highlight, Password protected and Sensitive." width="1000" height="560" loading="lazy" /></a>

- **Public**: visitors can open the album. The switches below then decide what they may do:
  - **Original**: visitors see the full-resolution photos, not only the smaller versions;
  - **Hidden**: the album is not listed in the gallery; visitors need its link;
  - **Downloadable**: visitors can download the album and its photos. Downloads give the full-resolution files even when **Original** is off, unless the administrator turns on [`download_follows_full_photo_access`](/docs/getting-started/settings/#download_follows_full_photo_access): with **Original** off, visitors then download at most the medium size of each photo (videos, and photos without a medium size, are downloaded as shown);
  - **Allow uploads** <span class="se-tag">SE</span>: visitors can upload photos into the album;
  - **Visitors may highlight**: visitors can highlight photos, for example to mark their favourites;
  - **Visitors may pick, reject and label** <span class="pro-tag">Pro</span>: visitors can cull the album, for example a client choosing photos (with culling turned on);
  - **Password protected**: visitors must type a password, which you set in the field that appears.
- **Sensitive**: the album holds sensitive content; it is blurred in the listings and can ask visitors to confirm before they open it. See [Sensitive Albums](/docs/features/sensitive-albums/).

Sub-albums have their own visibility: making an album public does not make its sub-albums public.

## Share by link or QR code

The row of buttons under the album header has two ways to pass the album on:

- **Share Album**: copy the link, or send it by email or on social networks;
- **Share Card**: a card with a QR code of the album, ready to be scanned with a phone or printed.

<img src="/docs/img/usage/share-card.webp" alt="The share card of an album: its title, a QR code and the name of the owner." width="560" height="461" loading="lazy" />

Photos have the same two buttons in the photo view. For public albums without a password, **Embed Album** gives the code to show the album on another website.

The addresses of the photo files themselves can be protected too: signed links that expire, and AES-secured links that cannot be guessed. See [AES-Secured Links](/docs/se/aes-links/).

## What a visitor sees

A visitor who opens a password-protected album is asked for the password:

<img src="/docs/img/usage/visitor-unlock.webp" alt="The dialog a visitor sees on a password-protected album, with the password field." width="560" height="285" loading="lazy" />

Once the right password is typed, the album opens, together with the other albums that share that password. Visitors only see what the visibility switches allow: no originals unless **Original** is on, no download button unless **Downloadable** is on.

## Share with users

To give other users of your Lychee access to an album, open its **Album Settings** and go to **Share Album**. This section appears when there are other users to share with.

<a href="/docs/img/usage/album-share.webp" title="Open the full-size screenshot"><img src="/docs/img/usage/album-share.webp" alt="The Share Album section: the list of users with access (empty here), the Add a new access permission button and the Propagate button." width="940" height="190" loading="lazy" /></a>

1. Click **Add a new access permission**.
2. Choose a user, or a [user group](/docs/se/user-groups/) <span class="se-tag">SE</span>.
3. Tick what they may do:
   - read access, always given;
   - **access to the original photos**;
   - **download**;
   - **upload**;
   - **edit**;
   - **move, copy and merge**;
   - **delete**;
   - **highlight**;
   - **pick, reject and colour labels** <span class="pro-tag">Pro</span>, with culling turned on.
4. Click **Share**.

The users then find the album in their gallery. Each line of the list can be changed later, or removed. **Propagate** copies the access of this album to all its sub-albums; tick *Overwrite* to replace what the sub-albums already have instead of adding to it.

### All your shares on one page

**Sharing**, at the bottom of the menu, lists every album with the users who have access to it. Search an album by its title, hide the albums that are not shared, change any access in place, or click **Bulk share** to share several albums with several users at once. This page needs a large screen.

## Access at a glance

| Who | How they get in | What decides what they can do |
|:--|:--|:--|
| Visitor | The album is public (and they know the password or the link, when needed) | The visibility switches |
| User | The album is shared with them, or with a group they belong to | The permissions ticked for them |
| Owner and administrators | Always | Everything |
