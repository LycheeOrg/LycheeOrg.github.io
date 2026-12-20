---
title: Webshop Overview
description: Sell digital copies, prints and custom sizes of your photos from your Lychee gallery, paid with Mollie, PayPal or offline.
sidebar:
  order: 1
  badge:
    text: Pro
    variant: caution
---

The **webshop** lets visitors buy your photos straight from your gallery: digital files at the size and licence you choose, prints, or exports at a pixel size you define. It is part of **Lychee Pro**, the [Supporter Edition](/docs/se/overview/) tier for professional photographers.

<img src="/docs/img/webshop/buy-dialog.webp" alt="The price dialog of a photo: the album's description for clients, the Digital, Print and Pixel tabs, and three digital prices (medium personal €9.00, original commercial €90.00, original personal €25.00), each with a basket button." width="560" height="438" loading="lazy" />

## How a sale works

1. **You put an album on sale.** In the album's settings you give it prices: which sizes, which licences, which prints. See [Products & Prices](/docs/webshop/products/).
2. **A visitor fills a basket.** Each photo of the album has a basket button; it opens the prices above. See [What Buyers See](/docs/webshop/buying/).
3. **They check out.** They give an email address, accept your terms, and pay by card through Mollie or with PayPal. With offline payments, they place the order and pay you directly. See [Payment Setup](/docs/webshop/payments/).
4. **The order is delivered.** Lychee delivers paid digital files itself. Prints, full-resolution exports and pixel sizes wait for you to add a download or tracking link. See [Order Management](/docs/webshop/orders/).
5. **The buyer downloads.** Their order page lists each item with a **Download** button, or a **Track shipment** link for a print.

## What you can sell

| Type | Size | Licence | Delivered |
|---|---|---|---|
| Digital | **medium**, **medium2x** (the high-density medium) or **original** (the uploaded file) | personal, commercial or extended | by Lychee, as soon as the order is paid |
| Digital | **full**: a full-resolution file you prepare | personal, commercial or extended | by you, with a download link |
| Print | a print size from your catalogue, for example 40 × 60 cm on matte paper | none | by you, with a tracking link |
| Pixel | a size in pixels from your catalogue, for example 1080 × 1350 px | personal, commercial or extended | by you, with a download link |

You define the print and pixel sizes once, in the [Size Catalogue](/docs/webshop/products/#define-your-print-and-pixel-sizes).

## What Lychee does not do

- **It sends no email**, neither to the buyer nor to you. Keep an eye on the [Orders](/docs/webshop/orders/) page, and contact buyers yourself when an order needs it (offline payments, prints).
- **No taxes, shipping costs, discounts or coupons.** The price shown is the price paid: include VAT and postage in your prices.
- **No refunds.** Refund a payment from your Mollie or PayPal dashboard.
- **One currency** for the whole shop. Changing it later relabels existing prices and orders; it does not convert them.
- **No payment notifications from the provider.** An order is confirmed when the buyer's browser comes back from Mollie or PayPal. If the buyer closes the tab during the payment, the order stays in **Processing** and Lychee cannot complete it: compare with your provider's dashboard.

## Before you open the shop

- A **Pro** licence: see [How to get the Supporter Edition](/docs/se/overview/#how-to-get-the-supporter-edition).
- The **owner's account**. Prices and sizes are managed by the owner of the installation only (the admin with the red crown in the [Users](/docs/usage/users/) list), not by other admins.
- Lychee served over **HTTPS**, at the address set in `APP_URL`: payment providers send buyers back to that address.
- A **Mollie** or **PayPal** account, or [offline payments](/docs/webshop/payments/#offline-payments).
- Albums for sale that buyers can open: public, or shared with them. Turn off **Downloadable** and **Original** in their [visibility](/docs/usage/sharing/#who-can-see-an-album), or visitors can take the files without paying.
- A test purchase in [sandbox mode](/docs/webshop/payments/#test-before-going-live).

:::caution[Disclaimer]
Lychee is developed under the MIT licence: LycheeOrg is not responsible nor liable for any issues or losses arising from the webshop or the payment processing. Check that your setup works correctly and securely before using it in production. Lychee shows this notice on the shop's admin pages until an admin clicks **I understand**.
:::

## In this section

| Page | What it covers |
|---|---|
| [Shop Settings](/docs/webshop/configuration/) | Turn the shop on, currency, guest checkout, terms, fulfilment |
| [Products & Prices](/docs/webshop/products/) | Print and pixel sizes, prices on an album |
| [Payment Setup](/docs/webshop/payments/) | Mollie, PayPal, sandbox mode, offline payments |
| [What Buyers See](/docs/webshop/buying/) | Basket, checkout, order page and downloads |
| [Order Management](/docs/webshop/orders/) | Order statuses, payments, delivery |
