---
title: Getting Around
description: "A tour of Lychee's interface: the gallery, the menu, the command palette, signing in, themes, and Lychee on a phone."
sidebar:
  order: 0
---

When you open Lychee you arrive in the **gallery**, the page that lists your albums. If your administrator has turned on the landing page, you see it first: click **Access the gallery** (or press `g`) to get to the albums.

## The gallery

<a href="/docs/img/usage/gallery.webp" title="Open the full-size screenshot"><img src="/docs/img/usage/gallery.webp" alt="The gallery: the smart albums at the top, the albums below, the header buttons at the top right, the menu button at the top left." width="1440" height="810" loading="lazy" /></a>

1. **Menu**: opens the [menu](#the-menu) on the left side.
2. **Smart albums**: albums that Lychee fills by itself, such as *Highlighted*, *On This Day* or the photos rated five stars. See [Smart Albums](/docs/features/smart-albums/).
3. **Your albums**: click a tile to open the album. Small badges in the top-left corner tell you more about an album: an eye when it is public (green when it is listed, another colour when it is hidden and only reachable by its link), a padlock when it is protected by a password, a warning sign when it is marked as sensitive.
4. **Grid View / List View**: shows the albums as tiles or as a list with their details.
5. **Search** (`/`): searches photos and albums. See [Search](/docs/features/search/).
6. **Keyboard Shortcuts** (`?`): lists the [keyboard shortcuts](/docs/usage/keyboard/).
7. **Add** (`+`): uploads photos and creates albums. See [Photos](/docs/usage/photos/#upload-photos) and [Albums](/docs/usage/albums/#create-an-album).
8. **Album tree**: the round button at the bottom left opens a tree of all your albums, to jump to any of them in one click.

On narrow screens, the buttons of the header are gathered under a **More** button (two small chevrons).

## The menu

<img src="/docs/img/usage/left-menu.webp" alt="The menu, open on the left side of the gallery." width="460" height="810" loading="lazy" />

The menu leads to everything that is not an album:

- **Flow**: your albums as a feed of cards, each with a carousel of its photos. See [Flow](/docs/features/flow/).
- **Timeline**: every photo in the order it was taken. See [Timeline](/docs/features/timeline/).
- **Tags**: all the tags of your photos. See [Tagging](/docs/features/tagging/).
- **People**: the people found in your photos, when facial recognition is on. See [Facial Recognition](/docs/features/facial-recognition/).
- **Frame**: a full-screen slideshow for a spare screen or a tablet. See [Frame](/docs/features/frame/).
- **Map**: your photos on a world map. See [Map](/docs/features/map/).
- **Public insights** <span class="se-tag">SE</span>: charts about the public part of the gallery, when the administrator publishes them. See [Public insights](/docs/se/insights/#public-insights).
- **Embed Photo Stream**: the code to show your latest photos on another website.
- **Admin**: the administration pages (settings, users, maintenance), for administrators.
- **About**, **Changelog** and **API Documentation**.

At the bottom of the menu:

- **User**: your profile, where you change your username and password.
- **Sharing**: an overview of the albums you share with other users. See [Sharing](/docs/usage/sharing/#share-with-users).
- **Insights** <span class="se-tag">SE</span>: charts about your whole library. See [Insights](/docs/se/insights/).
- Your username, and the button to sign out.

An entry only shows when its feature is turned on and you are allowed to use it.

## The command palette

Press `ctrl`+`k` (`cmd`+`k` on macOS) on any page to open the command palette. Start typing to find:

- **albums**, by their title;
- **photos**, once you have typed enough characters for a search (4 by default);
- **pages**, such as the timeline, the map or the settings;
- **actions** for the page you are on: create an album, upload photos, open the album settings, share the album, switch between light and dark mode, change the language.

Use the arrow keys to choose and `enter` to go.

<img src="/docs/img/usage/spotlight.webp" alt="The command palette, searching for 'bridge': the matching albums and photos are listed under the search box." width="632" height="449" loading="lazy" />

## Signing in

Visitors who are not signed in see only what has been made public. To sign in, click **Sign-In** in the header, or **Login** at the top of the menu, or press `l`. Then enter your username (or your email address, when the administrator allows it) and your password, and click **Sign-In**. Tick **Remember me** to stay signed in on this device.

<img src="/docs/img/usage/sign-in.webp" alt="The sign-in dialog with the Username and Password fields, Remember me, and the Cancel and Sign-In buttons." width="560" height="368" loading="lazy" />

Depending on how Lychee is set up, the dialog also offers:

- the **key icon**, to sign in with a passkey or a security key (WebAuthn);
- one icon for each external sign-in provider (OAuth), such as GitHub or Google;
- **Email me a sign-in link** <span class="pro-tag">Pro</span>, a button that appears in the username field when you type an email address.

See [Users](/docs/usage/users/) for how accounts are created.

## Light and dark

Lychee uses a dark theme by default. To switch, open the command palette and choose **Switch to light mode** (or **Switch to dark mode**). For an administrator this changes the default of the whole gallery; for everyone else it only changes their own browser.

## On a phone

<img src="/docs/img/usage/phone-gallery.webp" alt="The gallery on a phone: the smart albums and the albums in two columns." width="300" height="649" loading="lazy" />

Lychee works the same way on a phone, with a few differences:

- the header buttons are under the **More** button;
- the album tree and the comments slide in from the side and cover the page;
- to select several photos or albums, tap **Toggle selection mode** in the header, then tap the items;
- in the photo view, swipe to go to the next or previous photo, and pinch to zoom.
