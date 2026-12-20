---
title: Users
description: Create users and choose what they may do, invite people, manage your own account, and the ways to sign in.
sidebar:
  order: 3
---

Lychee can have as many users as you like. Each user has their own albums, and sees the albums other users [share with them](/docs/usage/sharing/#share-with-users).

## Manage users

Administrators open the menu, choose **Admin**, then **Users**.

<img src="/docs/img/usage/users.webp" alt="The Users page: the Invite user and Create a new user buttons, and the list of users with their rights shown as ticks, the space they use, and the Edit and Delete buttons." width="800" height="370" loading="lazy" />

Each line shows a user, a tick for each of their rights, and the space their photos take. The **?** button at the top right explains the icons of the columns. **Edit** changes a user; **Delete** removes them. A crown marks the administrators: red for the owner of the installation, orange for the others. The owner cannot be edited or deleted from this page.

## Create a user

Click **Create a new user**.

<img src="/docs/img/usage/user-create.webp" alt="The new user dialog: Username, Password, the rights as checkboxes, Upload trust level, quota and admin note." width="552" height="629" loading="lazy" />

1. Type a **Username** and a **Password**.
2. Tick what the user may do:
   - **User can upload content.** This also lets them share their albums and edit, move and delete their own content.
   - **User can share their albums.**
   - **User can edit, move and delete their own content.**
   - **User can use the MCP server (AI assistants).**
   - **User can modify their profile (username, password).**
   - **User has admin rights.** <span class="se-tag">SE</span>
3. Choose the **Upload trust level**: whether the photos they upload are visible at once (**Trusted**) or must be approved by an administrator first (**Check**). With the Supporter Edition, **Trust but Verify** and **Monitor** sit in between, and decide what happens to photos flagged by [NSFW Classification](/docs/se/nsfw-classification/).
4. With the Supporter Edition, set a storage limit (**User has quota limit.**) and an **Admin note**, which only administrators see.
5. Click **Create**.

## Invite people

Click **Invite user** to get a sign-up link to send to someone. The link stays valid for a few days and cannot be withdrawn once sent. Your administrator can also open a public sign-up page, where anyone may create an account.

## Your own account

**User**, at the bottom of the menu, opens your profile, where you can:

- change your username, password and email address;
- link your account to an external sign-in provider (OAuth);
- register passkeys and security keys (WebAuthn), to sign in without a password;
- choose how albums shared with you appear in your gallery.

## Ways to sign in

- **Username and password**; with `email_login_enabled`, the email address works instead of the username.
- **Passkeys and security keys** (WebAuthn): the key icon in the sign-in dialog, or `k` on the gallery for visitors.
- **External providers** (OAuth), one icon per configured provider.
- **LDAP** or Active Directory (`LDAP_ENABLED` in `.env`).
- **Sign-in link** <span class="pro-tag">Pro</span>: users who type their email address can ask for a link by email (`magic_link_enabled`, needs a mail configuration).

See [Signing in](/docs/usage/getting-around/#signing-in) for the dialog itself.

## Upload trust levels

| Level | Uploads |
|:--|:--|
| `trusted` (default, `default_user_trust_level`) | Visible at once, as far as the album's visibility allows |
| `trust_but_verify` <span class="se-tag">SE</span> | Visible at once; always scanned by [NSFW Classification](/docs/se/nsfw-classification/), whose milder findings are approved automatically and whose blocking findings follow your settings |
| `monitor` <span class="se-tag">SE</span> | Visible at once; always scanned by NSFW Classification |
| `check` | Hidden until an administrator approves them in **Moderation** |

## Supporter Edition features

With the [Supporter Edition](/docs/se/overview/):

- **Space usage**: see how much storage each user takes.
- **Upload quotas**: a storage limit per user.
- **Admin notes**: notes on a user account that only administrators see.
- **Several administrators**: give admin rights to other users.
- **Guest upload trust level**: the trust level of uploads by visitors (`guest_upload_trust_level`, `check` by default).
- **User groups**: share albums with groups of users. See [User Groups](/docs/se/user-groups/).
