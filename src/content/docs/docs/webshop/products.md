---
title: Products & Prices
description: Define your print and pixel sizes, then put an album on sale with its prices.
sidebar:
  order: 3
  badge:
    text: Pro
    variant: caution
---

What you sell is set **per album**: every photo of an album on sale gets the album's prices. Before you start, turn the shop on in [Shop Settings](/docs/webshop/configuration/).

:::note[The owner sets the prices]
Prices and sizes are managed by the **owner** of the installation only: the admin with the red crown in the [Users](/docs/usage/users/) list. Other admins see the same pages, but cannot save them.
:::

## Define your print and pixel sizes

Skip this step if you only sell digital files at medium or original size.

Open **Size Catalogue**, from the admin dashboard (**Admin** in the left menu). It holds two lists:

<a href="/docs/img/webshop/size-catalogue.webp" title="Open the full-size screenshot"><img src="/docs/img/webshop/size-catalogue.webp" alt="The Size Catalogue: two print sizes (Small print, 20×30 cm, Matte fine art; Large print, 40×60 cm, Matte fine art) and one pixel size (Social media, 1080×1350 px), each active, with edit and delete buttons." width="1260" height="350" loading="lazy" /></a>

- **Print Sizes**: the prints you offer. Click **Add Print Size**, give it a label, its width and height in cm or inches, and a paper type if you like.
- **Pixel Sizes**: exports at a fixed size in pixels, for example for social media. Click **Add Pixel Size**, give it a label, a width and a height.

A size whose **Active** box is off is hidden from buyers. A size used by an album cannot be deleted: remove it from the album first. Orders already placed keep their size.

## Put an album on sale

Open the album, click **Album Settings** (the cog), and choose **Shop Management** in the side menu.

<a href="/docs/img/webshop/album-prices.webp" title="Open the full-size screenshot"><img src="/docs/img/webshop/album-prices.webp" alt="The Shop Management section of an album's settings, with numbered markers: 1 the description for clients, 2 the owner's note, 3 three digital prices with their licence and size, 4 two print size prices, 5 one pixel size price, 6 the Update button." width="1170" height="740" loading="lazy" /></a>

1. **Description for clients**: shown to buyers at the top of the price dialog, for example your paper and delivery times. Left empty, the shop's default description is shown.
2. **Owner's Note**: for you only, shown on the Purchasables page.
3. **Digital prices**: a price, a **License Type** (personal, commercial or extended) and a **Variant**, the size: medium, medium2x, original, or full (a file you prepare and deliver yourself). **Add Price** adds a row; the bin removes one.
4. **Print Size Prices**: a print size from your catalogue and its price. **Add Print Size Price** adds a row.
5. **Pixel Size Prices**: a pixel size, a licence and a price. **Add Pixel Size Price** adds a row.
6. **Set Purchasable** puts the album on sale. Once it is on sale, the buttons read **Update**, to save new prices, and **Disable**, to take the album off sale and delete its prices.

**Set Purchasable and propagate** puts the album and all its sub-albums on sale with the same prices. It copies the prices once: later changes to the parent album, and sub-albums created later, are not included.

Good to know:

- Prices go from 0 to 10,000.00 in the shop's currency.
- All the photos of an album share its prices: there is no price for a single photo.
- Buyers are only offered **medium** and **medium2x** for photos that have that size.
- When an album has a single digital price and no print or pixel sizes, the basket button adds the photo at once, without the dialog.
- A warning shows when two digital prices have the same licence and size; remove one of them.
- Moving a photo to another album makes it follow that album's prices.

## The Purchasables page

**Purchasables**, from the admin dashboard, lists every album on sale with its description, your note and its digital prices. It is a summary: open the album to change its prices.

## Selling and showing

Buyers see the photos as visitors do, so set up the album for selling:

- In its [visibility](/docs/usage/sharing/#who-can-see-an-album), make it **Public** (or share it with your buyers), and turn off **Original** and **Downloadable**: otherwise visitors can download the files without buying them.
- Add a [watermark](/docs/se/watermarking/) to the photos visitors see; buyers receive the files without it.
- [Auto-resize originals](/docs/se/uploads/#auto-resize-originals) never shrinks a photo that is on sale or has been sold.
