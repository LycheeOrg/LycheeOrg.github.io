---
title: Order Management
description: Follow the orders of the Lychee webshop, confirm offline payments, and deliver prints and files.
sidebar:
  order: 6
  badge:
    text: Pro
    variant: caution
---

## The Orders page

Open **Orders** in the left menu. As an admin you see every order of the shop; other signed-in users see their own.

<a href="/docs/img/webshop/orders.webp" title="Open the full-size screenshot"><img src="/docs/img/webshop/orders.webp" alt="The Orders page with three orders: an Offline order of €90.00 with Mark as Paid, a Completed order of €89.00 with Require Attention, and a Closed order of €34.00 with View Details." width="1270" height="300" loading="lazy" /></a>

Each row shows the client's email, the start of the transaction ID (click it to open the order), the status, the amount, the date, and what the order needs from you:

| Action | When | What to do |
|---|---|---|
| **Mark as Paid** | an *Offline* order | Click it once you have received the payment. |
| **Require Attention** | a paid order with an item still to deliver | Open the order and [deliver](#deliver-by-hand) the item. |
| **Mark as Delivered** | a paid order whose items all have their link, but which is not closed yet | Click it to close the order. |
| **View Details** | a delivered order | Opens the order. |

The **?** button above the list explains the statuses. The page needs a large screen.

## Order statuses

| Status | Meaning |
|---|---|
| **Pending** | A basket that was never checked out. Hidden from the list, see [Abandoned baskets](#abandoned-baskets). |
| **Processing** | The buyer is paying with Mollie or PayPal. |
| **Offline** | Placed with offline payments: waiting for you to receive the money. |
| **Completed** | Paid; at least one item is waiting to be delivered. |
| **Closed** | Paid and delivered. |
| **Cancelled** | The buyer cancelled the payment. |
| **Failed** | The payment failed. |

An order goes from **Processing** (or **Offline**, once you mark it as paid) to **Completed**, then to **Closed** when every item is delivered.

## Delivery

When an order is paid, Lychee delivers what it can by itself (with the auto-fulfilment settings on, as they are by default, see [Shop Settings](/docs/webshop/configuration/)):

- items sold as **medium**, **medium2x** or **original** are linked to the photo's own file, and the buyer can download them straight away;
- if every item is delivered this way, the order is **Closed** at once.

Lychee cannot deliver **full**-size files, **pixel** sizes and **prints**: you prepare those, then add their links by hand. The same goes for an item whose photo has been deleted, or lacks the size sold.

### Deliver by hand

Open the order from the list.

<a href="/docs/img/webshop/order-deliver.webp" title="Open the full-size screenshot"><img src="/docs/img/webshop/order-deliver.webp" alt="A Completed order of a 40 × 60 cm print: a tracking link is typed in the field of the item, and the Deliver button has appeared." width="1220" height="530" loading="lazy" /></a>

1. In the field of each item to deliver, paste where the buyer gets it: for a file, a download link (your cloud storage, for example); for a print, the tracking link or code of the shipment. Links are limited to 190 characters.
2. Click **Deliver**, which appears once you have typed a link.

The order is then **Closed**, and the buyer sees a **Download** button, or **Track shipment** for a link starting with `http`, on their order page. Lychee also delivers any item it can do itself at that moment.

**Deliver** closes the order even when an item is left empty, so fill every field first. To change a link of a delivered order, click **Edit**, change it, and **Deliver** again.

Only paid orders can be delivered: mark an offline order as paid first.

### Offline payments

For an **Offline** order, contact the buyer with your payment instructions (Lychee sends no email). When the money has arrived, click **Mark as Paid** in the list: the order turns **Completed**, and the digital items are delivered as above. See [Offline payments](/docs/webshop/payments/#offline-payments).

## Sending the order link

Lychee sends no email, so buyers rely on the confirmation page they saw at checkout. To send a buyer their order page, open a delivered order and click the copy button next to its **Transaction ID**: it copies the order's link, which works without an account.

## Abandoned baskets

Each visitor's basket is kept as a *pending* order, even when it stays empty. Pending orders are hidden from the Orders list; when some are old, the list offers **Show pending orders** and, for admins, **Clean stale orders**, which deletes the abandoned baskets of visitors that are more than two weeks old. **Maintenance** offers the same as **Delete old orders**. Orders of signed-in users are never deleted.

## Maintenance

On the **Maintenance** page (admin dashboard), with the shop on:

- **Fulfill orders** runs the automatic delivery again on paid orders, for example after you uploaded a missing size;
- **Delete old orders** deletes the abandoned baskets (see above).

**Settings → Diagnostics** also lists paid orders that are still waiting for delivery.
