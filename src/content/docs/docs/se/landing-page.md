---
title: Landing Page
description: "Design the front page of your Lychee: layouts, background, animations, links, and featured photos and albums."
sidebar:
  order: 6
  badge:
    text: SE
    variant: tip
---

The landing page is the first thing visitors see: a full-screen photo with your name and a way into the gallery. Every edition has the **Classic** layout. Lychee SE adds three more, richer animations, and a section of featured work under the photo, to turn Lychee into a portfolio site.

## Turn it on

The landing page is shown at the address of your Lychee when **Display the landing page** is on, in **Settings → Landing page**. Without it, visitors land straight in the gallery.

Its texts come from the same section of the Settings: **Title on the landing page**, **Subtitle on the landing page**, and **Website Owner**, used in the copyright line at the bottom of the page.

## The four layouts

### Classic

<a href="/docs/img/se/landing-classic.webp" title="Open the full-size screenshot"><img src="/docs/img/se/landing-classic.webp" alt="The Classic landing page: a full-screen mountain photo, the site title at the top left, Gallery and Contact links at the top right, and an Access the gallery link in the middle." width="1440" height="810" loading="lazy" /></a>

The photo, your title, and a link into the gallery. Free.

### Portfolio <span class="se-tag">SE</span>

<a href="/docs/img/se/landing-portfolio.webp" title="Open the full-size screenshot"><img src="/docs/img/se/landing-portfolio.webp" alt="The Portfolio landing page: the site title LYCHEE and the subtitle in the middle of the photo, an Access the gallery button under them, and Gallery and Contact links at the top right." width="1440" height="810" loading="lazy" /></a>

A portfolio front page: your title centred on the photo, a button into the gallery, and, as visitors scroll, your [featured work](#featured-work).

### Meridian <span class="se-tag">SE</span>

<a href="/docs/img/se/landing-meridian.webp" title="Open the full-size screenshot"><img src="/docs/img/se/landing-meridian.webp" alt="The Meridian landing page: a fine vertical line crosses the darkened photo, carrying the rotated label Explore, View the gallery; the title sits at the top left." width="1440" height="810" loading="lazy" /></a>

Fine vertical lines cross the photo, each carrying a rotated label: **Explore** leads into the gallery, a second line to the contact page when the [contact form](/docs/se/contact-form/) is on. The lines are thin: on a bright photo, raise the **Backdrop opacity** (40 % here) so they stand out.

### Studio <span class="se-tag">SE</span>

<a href="/docs/img/se/landing-studio.webp" title="Open the full-size screenshot"><img src="/docs/img/se/landing-studio.webp" alt="The Studio landing page: a sign-in panel on the right of the photo, with the title LYCHEE, the subtitle, the Username and Password fields, the Sign-In button and a View public gallery link." width="1440" height="810" loading="lazy" /></a>

A sign-in page: the photo, and a panel with your title, the sign-in form, and **View public gallery**. For a private installation, or a client portal.

Without SE, a saved Portfolio, Meridian or Studio layout falls back to Classic.

### On a phone

<img src="/docs/img/se/landing-phone.webp" alt="The Portfolio landing page on a phone: the portrait background photo, with the title and the Access the gallery button." width="390" height="844" loading="lazy" />

Phones show the **portrait** background photo, so pick one that works upright (see [Background](#background)). In the Studio layout, the sign-in panel moves under the title.

## Design it

Open **Admin** in the left menu, then the **Landing Page** tile. The page has three tabs: **Settings**, **Links** and **Featured**.

<a href="/docs/img/se/landing-config.webp" title="Open the full-size screenshot"><img src="/docs/img/se/landing-config.webp" alt="The Settings tab of the Landing Page: the Layout & Structure section (Layout Portfolio, Intro splash screen, Animation preset Classic fade, Backdrop opacity), the Hero section and the Background (Landscape) section on the left; the Live Preview with its Save button on the right." width="1440" height="810" loading="lazy" /></a>

The **Live Preview** on the right shows your changes as you make them, as a computer or as a phone (the two buttons above it). Nothing is saved until you click **Save**.

### Layout & Structure

| Setting | |
|---|---|
| **Layout** | Classic, Portfolio, Meridian or Studio. |
| **Intro splash screen** | A short intro, with your title, before the page appears. |
| **Animation preset** | How the page appears: **None** and **Classic fade** for every layout; **Slide reveal** for Studio and Meridian; **Zoom in**, **Parallax scroll** and **Slide reveal** for Portfolio. All but None and Classic fade are <span class="se-tag">SE</span>. |
| **Backdrop opacity** | Darkens the photo behind the text, from 0 to 100 %. |

### Hero

The title block: **Hero text position** (a corner or the centre), **Hero text color** and **Hero text opacity**.

### Background

**Background (Landscape)** is shown on wide screens, **Background (Portrait)** on tall ones, such as phones. For each, choose its **Source**:

| Source | |
|---|---|
| **URL** | An image from anywhere: its address. |
| **Photo ID** | A photo of your library: open it and copy the last 24 characters of its address. |
| **Random public photo** | A different public photo on every visit. |
| **Latest album cover** | The cover of the most recently published public album. |
| **Random photo from album** | A different photo of one album on every visit: give the album's ID. |

### Call-to-Action Position

Where the button into the gallery sits: one of nine **Position**s, fine-tuned with a **Horizontal Shift** and a **Vertical Shift** (in % of the screen, or in pixels with **Shift unit**). Its text can be changed too; empty, it is the layout's own.

### Login Panel

For the Studio layout: the sign-in panel on the **Side** or in the **Center**. On narrow screens it is always centred under the title.

### Meridian Rails

For the Meridian layout: how far down each line its label sits (**Explore label height**, **Contact label height**) and how far from the left edge each line stands (**Explore rail position**, **Contact rail position**).

### Content

An **About section**, with your own **About text**: a few words about you or your studio.

These settings are also listed, one by one, in **Settings → Landing page**.

## Links

<a href="/docs/img/se/landing-links.webp" title="Open the full-size screenshot"><img src="/docs/img/se/landing-links.webp" alt="The Links tab: the built-in Gallery and Contact links, each marked Built-in, placed in the Nav, with their Enabled switch, edit button and a lock." width="1260" height="235" loading="lazy" /></a>

The **Links** tab (every edition) adds links to the page's navigation, its footer, or both: your Instagram, your shop, your about page. **Create Link**, give it a **Label** and a **URL**, choose its **Placement** (**Nav**, **Footer** or **Nav & Footer**) and whether to **Open in new tab**. Drag the handles to reorder the links; the switch hides one without deleting it.

**Gallery** and **Contact** are built in: you can hide them, move them, or change their label, but not their target, and not delete them. The Studio layout has no navigation: there, links show in the footer only.

## Featured work

<span class="se-tag">SE</span> On the Portfolio layout, the **Featured** tab fills a **Recent Work** section under the landing photo, a mosaic visitors reach by scrolling:

<a href="/docs/img/se/landing-featured.webp" title="Open the full-size screenshot"><img src="/docs/img/se/landing-featured.webp" alt="The Recent Work section of the Portfolio landing page: a mosaic of twelve featured photos." width="1440" height="810" loading="lazy" /></a>

<a href="/docs/img/se/landing-featured-tab.webp" title="Open the full-size screenshot"><img src="/docs/img/se/landing-featured-tab.webp" alt="The Featured tab: Enable featured content is on, the Mode is Manual (curate specific photos/albums), and a search box with an Add button sits above the list of featured photos, each with its switch and delete button." width="1260" height="640" loading="lazy" /></a>

Turn on **Enable featured content**, then choose its **Mode**:

- **Automatic (latest published public albums)**: the most recently published public albums, up to the **Number of automatic items** (24 by default);
- **Manual (curate specific photos/albums)**: search your photos and albums by title (**Search photos/albums by title…**), **Add** them, drag them into order, and switch any of them off for a while.

Featured items are shown to every visitor: in manual mode, feature only what you want public.
