---
title: Order Management
description: Manage orders, fulfillment, and download links in the Lychee webshop.
sidebar:
  order: 4
  badge:
    text: Pro
    variant: caution
---

## Viewing Orders

Access the orders page from the **left menu** in Lychee. Admins see every order; other logged-in users see their own. Each order shows its status:

- **Offline** — to be paid manually (see [Offline Payments](/docs/webshop/payments/#offline-payments))
- **Processing** — payment is being processed
- **Completed** — paid, waiting for fulfillment
- **Closed** — delivered
- **Cancelled** / **Failed** — the payment was cancelled or failed

Orders that were created but never paid (**pending**) are hidden by default.

![Admin orders list](/docs/img/webshop/admin-orders.png)

Each order displays the customer details, selected photos with their sizes, and the payment status.

![Order detail with line items](/docs/img/webshop/admin-order-detail.png)

## Fulfilling Orders

### Auto-fulfillment

When **auto-fulfillment** is enabled in the webshop settings (`webshop_auto_fulfill_enabled`, on by default) and the payment is confirmed, Lychee automatically links every item sold as _medium_, _medium2x_, or _original_ to the matching file of the photo and makes it available to the customer for download.

When every item of an order can be fulfilled this way, the order is closed automatically and no manual action is needed.

![Auto-fulfilled order with download link](/docs/img/webshop/admin-fulfilled.png)

### Manual Fulfillment

For _full_-resolution exports, custom pixel sizes, prints, or when auto-fulfillment is disabled:

1. Open the order from the orders list.
2. Click **Edit**.
3. For each order line, enter the URL where the customer can download the file (e.g. a link to an external service, a processed file, etc.) — or, for prints, a shipment tracking code or URL.
4. Click **Deliver**. The order is closed, and the customer will see the download link (or tracking link) on their order page.

When `webshop_manual_fulfill_enabled` is on (the default), delivering an order also links the items Lychee can fulfill by itself, as auto-fulfillment does. A completed order whose files you delivered by other means can also be closed with **Mark as Delivered** in the orders list.

## Marking Orders as Paid

For **offline payments**, only orders with the **offline** status can be marked as paid:

1. Find the order in the orders list.
2. Click **Mark as Paid**.
3. If auto-fulfillment is enabled, download links are generated automatically.

![Mark as paid](/docs/img/webshop/admin-mark-paid.png)

![Order marked as paid](/docs/img/webshop/admin-paid.png)

For **PayPal** and **Mollie** payments, the payment status is updated automatically via the payment gateway.

## Customer Download Experience

Once an order is fulfilled:

1. The customer receives a **shareable download link**.
2. Clicking the link opens a download page where they can retrieve their purchased photos.
3. Admins can copy the download link from the order details to share it directly.

![Guest order view](/docs/img/webshop/guest-order.png)

![Customer download page](/docs/img/webshop/guest-download.png)
