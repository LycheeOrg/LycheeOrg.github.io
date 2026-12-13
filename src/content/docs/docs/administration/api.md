---
title: "API"
description: "Lychee API documentation and entry points."
sidebar:
  order: 7
---

The current API provide the following entry points:
See:

- [routes/api_v2.php](https://github.com/LycheeOrg/Lychee/blob/master/routes/api_v2.php)
- [routes/api_v3.php](https://github.com/LycheeOrg/Lychee/blob/master/routes/api_v3.php) &mdash; read-only listing endpoints under `/api/v3/`, used by the v8 front-end. Most of them answer `403` unless v8 is enabled (`V8_ENABLED=true`).
- [routes/web-admin-v2.php](https://github.com/LycheeOrg/Lychee/blob/master/routes/web-admin-v2.php)
- [routes/web_v2.php](https://github.com/LycheeOrg/Lychee/blob/master/routes/web_v2.php)

Note that for all request, **'Accept: application/json' is mandatory** and that without mention of the contrary **'Content-Type: application/json' is also mandatory**.
The Content-Type check can be turned off with `REQUIRE_CONTENT_TYPE_ENABLED=false` in your `.env`.

As of version 4.8.1, the api documentation is moved directly inside your own Lychee instance. It is accessible at the url `https://yourLycheeInstance.org/docs/api` (admins also find it in the left menu under _API Documentation_). It documents the `/api/v2` endpoints.
To send requests from that page (the _Send API Request_ button), you need to set `REQUIRE_CONTENT_TYPE_ENABLED=false`; we recommend setting it back to `true` afterwards.
The page is not available when white label (`WHITE_LABEL_ENABLED`) is active.
It is also possible to see it on our demo website: [https://demo.lycheeorg.dev/docs/api](https://demo.lycheeorg.dev/docs/api)

## Authentication and CSRF

Lychee protects all stateful (cookie/session based) requests with Laravel's standard CSRF protection. This is what your browser uses automatically when you are logged in and is required for `POST`, `PUT`, `PATCH` and `DELETE` requests coming from a session.

When you script against the API (e.g. with `curl`, Python, or any external tool) you generally do not have a browser session or the associated CSRF cookie/header, so plain session-based requests will be rejected with a `419` error.

To avoid dealing with CSRF for such use cases, Lychee lets you authenticate with a personal **API token** instead. Any request that carries a valid `Authorization: Bearer <token>` header is treated as token-authenticated and skips CSRF verification entirely, regardless of the HTTP verb used.

### Generating a token

1. Log in to your Lychee instance and open your profile page (**User** in the left menu, `/profile`).
2. Click **API Token …**, then **Create a new token** (or **Reset the token** if one already exists).
3. Copy the token immediately — for security reasons it is only ever shown once and cannot be retrieved again later.
4. You can revoke the token at any time from the same dialog with **Disable**. Resetting the token also invalidates the previous one.

### Using the token

Send the token as a Bearer token in the `Authorization` header of your requests:

```bash
curl -X POST 'https://yourLycheeInstance.org/api/v2/Album' \
  -H 'Accept: application/json' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer <your-token-here>' \
  -d '{"title": "My album", "parent_id": null}'
```

:::caution
An API token grants full access to your account. Treat it like a password: never commit it to source control and revoke it immediately if you suspect it has leaked.
:::
