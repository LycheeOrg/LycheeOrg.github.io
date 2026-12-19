---
title: Payment Setup
description: Connect Mollie or PayPal to the Lychee webshop, test in sandbox mode, or take offline payments.
sidebar:
  order: 4
  badge:
    text: Pro
    variant: caution
---

Buyers pay with the providers you configure in your `.env` file (or the `environment` of your `docker-compose.yaml`). A provider is offered at checkout as soon as its keys are set. Restart Lychee (or its container) after changing them, and clear the configuration cache if you use one (`php artisan config:clear`).

| Provider | How the buyer pays | Keys |
|---|---|---|
| **Mollie** | by card, in a card form embedded in the checkout (with 3-D Secure when the bank asks for it) | `MOLLIE_API_KEY` and `MOLLIE_PROFILE_ID`, both required |
| **PayPal** | with the PayPal buttons, without leaving the checkout | `PAYPAL_CLIENT_ID` and `PAYPAL_SECRET` |
| **Offline** | outside Lychee: bank transfer, cash… | none: see [Offline payments](#offline-payments) |

Lychee sets its Content Security Policy for Mollie and PayPal by itself when their keys are present.

## Mollie

1. Create an account on [Mollie](https://www.mollie.com/) and complete its onboarding.
2. In the Mollie dashboard, copy your **API key** (a test key starts with `test_`, a live key with `live_`) and your **profile ID**.
3. Add them to your `.env`:

   ```ini
   MOLLIE_API_KEY=test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   MOLLIE_PROFILE_ID=pfl_xxxxxxxxxx
   ```

4. Restart Lychee.

## PayPal

1. Sign in to the [PayPal Developer](https://developer.paypal.com/) dashboard and create a **REST API app**.
2. Copy its **client ID** and **secret**: the sandbox ones for testing, the live ones for real payments.
3. Add them to your `.env`:

   ```ini
   PAYPAL_CLIENT_ID=your-client-id
   PAYPAL_SECRET=your-secret
   ```

4. Restart Lychee.

## Test before going live

`OMNIPAY_TEST_MODE` puts the shop in test mode. It is **off** when not set, so Lychee talks to the live providers unless you turn it on:

```ini
OMNIPAY_TEST_MODE=true
```

- **PayPal** then uses its sandbox: use the sandbox client ID and secret, and pay with a sandbox buyer account.
- **Mollie** follows its API key: with a `test_` key, payments are test payments. Use a test key together with test mode, and Mollie's test card numbers.

Place a few test orders from start to finish: the order is created, the payment goes through, the order turns **Completed** or **Closed**, and the buyer's order page offers the downloads. Then set your live keys, remove `OMNIPAY_TEST_MODE` (or set it to `false`), and restart.

**Settings → Diagnostics** warns while test mode is on, and when the shop is on with no payment provider.

:::caution[A test provider outside production]
When `APP_ENV` is not `production`, the checkout also offers a test provider, **Dummy**, that accepts a fake card: anyone can then "pay" for an order. Keep `APP_ENV=production` on a public shop. Diagnostics warns about this too.
:::

## How a payment completes

1. At checkout, the buyer chooses a provider in **Select your payment provider** and pays.
2. Mollie, or PayPal, sends the buyer's browser back to your Lychee, at the address set in `APP_URL`.
3. Lychee checks the payment with the provider, and the order turns **Completed**; digital items are delivered at once (see [Delivery](/docs/webshop/orders/#delivery)).

The provider does not notify Lychee by itself: the browser coming back is what completes the order. So:

- `APP_URL`, HTTPS and your reverse proxy must be right, or buyers cannot come back.
- A buyer who closes the tab during the payment leaves the order in **Processing**, and Lychee cannot complete it afterwards. If your provider shows the payment as received, deliver the files by other means, or refund it.

Lychee keeps no card data: card details go to Mollie, or stay with PayPal.

## Offline payments

To take payments outside Lychee (bank transfer, cash on delivery, an invoice), turn on **Keep webshop offline** in [Shop Settings](/docs/webshop/configuration/). Mollie and PayPal are then never used, even if their keys are set.

1. The buyer fills the basket and checks out with their email address; there is no payment step.
2. The order appears on your Orders page with the **Offline** status.
3. **Contact the buyer** with your payment instructions: Lychee sends no email. For a print, ask for the shipping address too, as it is not kept with offline orders.
4. When the money has arrived, click **Mark as Paid** next to the order in the [Orders](/docs/webshop/orders/) list. The order turns **Completed**, and Lychee delivers the digital items it can.
