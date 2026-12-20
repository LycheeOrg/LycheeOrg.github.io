---
title: Users & Sign-in
description: "Lychee SE and Pro options for accounts: several administrators, upload quotas, admin notes, and signing in with a link sent by email."
sidebar:
  order: 11
  badge:
    text: SE
    variant: tip
---

Users are managed on the **Users** page (left menu, or the admin dashboard), as described in [Users](/docs/usage/users/). Lychee SE adds three fields to the dialog that creates or edits a user:

<img src="/docs/img/se/user-dialog.webp" alt="The dialog that creates a user: Username, Password, the rights (upload, share, edit, MCP server, edit own profile), User has admin rights., the Upload trust level, User has quota limit. and the Admin note (not publically visible) box." width="552" height="629" loading="lazy" />

## Several administrators

Tick **User has admin rights.** to make a user an administrator. Admins have every right on the installation: all albums, the settings, the users.

One admin is the **owner** of the installation: the account created when Lychee was installed. In the users list, a red crown marks the owner, an orange crown the other admins. Some things stay with the owner:

- only the owner can edit or delete the owner's account;
- only the owner sees the licence key in the Settings, and can set a user's **Server import path**;
- the [webshop](/docs/webshop/products/)'s prices and sizes, and the [renaming rules](/docs/se/renamer/#rules-for-everyone) enforced for everyone, are the owner's.

If your licence lapses, existing admins stay admins.

## Upload quotas

Tick **User has quota limit.** and enter the quota in kB (0 uses the default). **Default space quota for new users.**, in **Settings → Users Management**, sets the default, such as `10GB`; users who sign up or are invited get it. `0 B` means no quota.

- A user's space counts every size of every photo in the albums they own, originals included.
- Uploading stops once the quota is reached: the upload shows "You have reached your quota." Imports count too, and so do [guest uploads](/docs/se/uploads/#guest-uploads), against the album owner's quota.
- Admins have no quota.
- The users list shows each user's space and quota as a bar.

## Admin notes

**Admin note (not publically visible)** keeps a private note on an account: who the person is, why they have access, until when. Only admins see it, in this dialog.

## Sign-in link by email

<span class="pro-tag">Pro</span> Users can sign in without a password: they type their email address in the sign-in form, click the mail button that appears in the field (**Email me a sign-in link**), and open the link they receive.

To offer it:

1. Configure mail in your `.env` (the `MAIL_*` variables, with a sender address): see [Configuration](/docs/getting-started/configuration/).
2. Turn on **Allow signing in with a link sent by email.** in **Settings → Users Management**.
3. Users set their email address in their profile.

A link works until it expires (**Sign-in link lifetime (minutes).**, 5 by default), as many times as it is opened, and changing the email address cancels the links already sent. It brings the user back to the album where they asked for it. Lychee answers the same whether or not the address belongs to an account, so the form cannot be used to find accounts; it sends at most one link a minute per account. LDAP accounts cannot use it.

**Settings → Diagnostics** warns when the option is on but cannot work, and says what is missing.

## LDAP

<span class="se-tag">SE</span> Users can sign in with their LDAP or Active Directory account: see [LDAP](/docs/getting-started/configuration/#ldap).
