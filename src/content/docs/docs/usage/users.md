---
title: Users
description: Manage users, authentication, and access control in Lychee.
sidebar:
  order: 3
---

Lychee supports multiple users with granular access control per album.

## Authentication Methods

- **Username/Password** — traditional login; with `email_login_enabled`, users can also sign in with their email address instead of their username
- **WebAuthn** — passwordless authentication using security keys or biometrics
- **OAuth** — sign in with external providers
- **LDAP** — authenticate against an LDAP or Active Directory server (`LDAP_ENABLED` in `.env`)
- **Sign-in link** (v8) — users who type their email address can ask for a sign-in link by email (`magic_link_enabled`, needs a mail configuration) <span class="pro-tag">Pro</span>

## User Management

- **Registration page** — allow new users to register
- **Invite links** — generate links to invite specific users
- **User rights** — per user: upload, share their albums, edit/move/delete their own content (upload implies the other two), edit their own profile, use the MCP server, and admin rights
- **Upload trust levels** — per user, decide whether uploads are public at once: `trusted` (default, `default_user_trust_level`), `trust_but_verify`, `monitor`, or `check` (uploads need admin approval). With [NSFW Classification](/docs/se/nsfw-classification/), the level also decides what happens to flagged photos
- **Cross-user sharing** — share albums between users on the same instance

## Access Control

Access rights are managed per album. You can:

- Make albums public or private
- Grant read or write access to specific users
- Control download permissions
- Set password protection on albums

## Supporter Edition Features

With the [Supporter Edition](/docs/se/overview/), you get additional user management capabilities:

- **Space usage tracking** — see how much storage each user consumes
- **Upload quotas** — set per-user upload limits
- **Admin notes** — add internal notes to user accounts
- **Multi-admin support** — delegate admin responsibilities
- **Guest upload trust level** — the trust level applied to anonymous uploads (`guest_upload_trust_level`, `check` by default)
- **User groups** — organize users into groups with shared permissions. See [User Groups](/docs/se/user-groups/).
