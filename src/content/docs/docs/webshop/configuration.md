---
title: Shop Settings
description: Turn the webshop on and set its currency, checkout, terms and fulfilment options.
sidebar:
  order: 2
  badge:
    text: Pro
    variant: caution
---

The shop's settings are in **Settings → Webshop**, on installations with a Pro licence. Every setting below **Enable webshop** stays greyed out until you turn it on.

## Settings

| Setting | Default | What it does |
|---|---|---|
| **Enable webshop** | off | Turns the shop on: the **Shop Management** section in the album settings, and the **Orders**, **Purchasables** and **Size Catalogue** pages. |
| **Purchasable currency** | EUR | The currency of every price and order: an ISO 4217 code, such as EUR, USD or GBP. Set it before you start selling. Changing it later relabels the existing prices and orders, it does not convert them. |
| **Default description for purchasable items** | *No description provided.* | Shown at the top of the price dialog for an album that has no description of its own. |
| **Allow guest checkout** | on | Visitors who are not signed in can buy with only an email address. Turned off, they must sign in before they can check out. |
| **Terms and Conditions URL** | empty | Linked from the consent box of the checkout. |
| **Privacy Policy URL** | empty | Linked from the consent box of the checkout. |
| **Default price in cents** | 0 | The price a new price row starts with: 1500 is 15.00. |
| **Default license type** | personal | The licence a new digital price row starts with. |
| **Default size variant** | medium | The size a new digital price row starts with. |
| **Keep webshop offline** | off | No online payment: orders are placed as *offline* and you collect the payment yourself. See [Offline payments](/docs/webshop/payments/#offline-payments). |

Three more settings are shown when **Expert Mode** is on, at the top of the Settings page:

| Setting | Default | What it does |
|---|---|---|
| **Enable LycheeOrg non-liability disclaimer** | on | Shows the [disclaimer](/docs/webshop/overview/#before-you-open-the-shop) on the Orders, Purchasables and Size Catalogue pages. Clicking **I understand** there turns it off. |
| **Enable auto-fulfillment of orders.** | on | When a payment completes, or when you mark an offline order as paid, Lychee delivers the items it can. See [Delivery](/docs/webshop/orders/#delivery). |
| **Enable auto-fulfillment of orders on manual action.** | on | When you click **Deliver** or **Mark as Delivered**, Lychee also delivers the items it can. |

The shop has no settings for taxes, shipping costs or a minimum order: include them in your prices.

## Terms and privacy

At checkout, buyers must tick **I agree to the privacy policy and terms of service.** The box is always there and cannot be skipped, and its two links point to the URLs above. Set both before you open the shop, or the links lead nowhere.

## Where to find the shop

With the shop on, the owner and admins get:

- **Orders**, in the left menu: every order of the shop. Signed-in users see the same entry, with their own orders.
- **Purchasables** and **Size Catalogue**: tiles of the admin dashboard (**Admin** in the left menu), or entries of the left menu's Admin section when the dashboard is turned off. These pages need a large screen.
- **Shop Management**, a section of each album's settings (the cog of the album header).

## Turning the shop off

:::caution
Turning **Enable webshop** off hides the shop's pages, but albums that still have prices keep their basket buttons, and visitors can still buy from them. To stop selling an album, open its **Shop Management** section and click **Disable**. The **Purchasables** page lists every album on sale.
:::
