---
title: Landing Page
description: "Design the front page of your Lychee: layouts, background, animations, links, and featured photos and albums."
sidebar:
  order: 5
  badge:
    text: SE
    variant: tip
---

The landing page is the first thing visitors see: a full-screen photo with your name and a way into the gallery. Every edition has the **Classic** layout; Lychee SE adds three more, with richer animations and a section of featured photos and albums, to turn Lychee into a portfolio site.

<a href="/docs/img/se/landing-portfolio.webp" title="Open the full-size screenshot"><img src="/docs/img/se/landing-portfolio.webp" alt="The Portfolio landing page: a full-screen mountain photo with the site title LYCHEE, the subtitle Self-hosted photo management, an Access the gallery button, and Gallery and Contact links at the top right." width="1440" height="810" loading="lazy" /></a>

## Turn it on

The landing page is shown when **Display the landing page** is on, in **Settings → Landing page**. The title and subtitle come from **Title on the landing page** and **Subtitle on the landing page**, in the same section.

## Design it

Open **Admin** in the left menu, then the **Landing Page** tile. The page has three tabs: **Settings**, **Links** and **Featured**. A **Live Preview** on the right shows your changes as you make them, on a computer or a phone; nothing is saved until you click **Save**.

<a href="/docs/img/se/landing-config.webp" title="Open the full-size screenshot"><img src="/docs/img/se/landing-config.webp" alt="The Landing Page settings: the Layout & Structure section (Layout Portfolio, Intro splash screen, Animation preset Classic fade, Backdrop opacity), the Hero section and the Background (Landscape) section on the left; the Live Preview with its Save button on the right." width="1440" height="810" loading="lazy" /></a>

The **Settings** tab, section by section:

- **Layout & Structure**: the **Layout**, the **Intro splash screen**, the **Animation preset**, and the **Backdrop opacity** that darkens the photo behind the text.
- **Hero**: the position, colour and opacity of the title.
- **Background (Landscape)** and **Background (Portrait)**: the photo shown on wide and on tall screens. Its **Source** is an image **URL**, a **Photo ID** of your library, a **Random public photo**, the **Latest album cover**, or a **Random photo from album**.
- **Call-to-Action Position**: where the button into the gallery sits, and its text.
- **Login Panel**: where the sign-in form opens.
- **Meridian Rails**: the lines of the Meridian layout.
- **Content**: an **About section** with your own text.

## Layouts

| Layout | Edition | |
|---|---|---|
| **Classic** | Free | The photo, your title and a button into the gallery. |
| **Portfolio** | <span class="se-tag">SE</span> | A portfolio front page, with your featured work under the photo. |
| **Meridian** | <span class="se-tag">SE</span> | Two vertical lines cross the photo, one into the gallery, one to the contact page. |
| **Studio** | <span class="se-tag">SE</span> | A sign-in page: the photo, and a sign-in panel with your title. |

The animations depend on the layout: **None** and **Classic fade** for all of them, plus **Slide reveal** for Studio and Meridian, and **Zoom in**, **Parallax scroll** and **Slide reveal** for Portfolio. Every animation other than None and Classic fade is <span class="se-tag">SE</span>. Without SE, a saved SE layout or animation falls back to Classic and Classic fade.

## Featured work

On the Portfolio layout, the **Featured** tab fills a **Recent Work** section under the landing photo.

<a href="/docs/img/se/landing-featured.webp" title="Open the full-size screenshot"><img src="/docs/img/se/landing-featured.webp" alt="The Recent Work section of the Portfolio landing page: a mosaic of twelve featured photos." width="1440" height="810" loading="lazy" /></a>

Turn on **Enable featured content**, then choose its **Mode**:

- **Automatic (latest published public albums)**: the most recently published public albums, up to the **Number of automatic items** (24 by default);
- **Manual (curate specific photos/albums)**: search your photos and albums by title, **Add** them, and order them.

Featured items are shown to every visitor, so feature only what you want public: manual mode lets you pick any item.

## Links

The **Links** tab (all editions) adds links to the navigation, the footer, or both: **Create Link**, give it a label and an address, and choose whether it opens in a new tab. The **Gallery** and **Contact** links are built in: you can hide them, not delete them. The Studio layout has no navigation: there, links show in the footer only.
