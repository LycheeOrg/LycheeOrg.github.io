---
title: Renaming Rules
description: Turn camera file names into readable titles with Lychee SE renaming rules, at upload or on photos and albums already in your library.
sidebar:
  order: 10
  badge:
    text: SE
    variant: tip
---

A photo uploaded as `IMG_0423_harbour_lights.jpg` gets the title *IMG_0423_harbour_lights*. Renaming rules clean such titles for you: drop the camera prefix, turn underscores into spaces, capitalise the words, and the photo is called *Harbour Lights*. Rules rename **titles**, never the files themselves.

## Turn it on

In the **Renamer** section of the Settings, turn on **Enable renamer rules**. Two more settings, on by default, choose what is renamed:

- **Enable renamer rules on photo titles at import/upload**;
- **Enable renamer rules on album titles at creation**: albums created from folders, by an import, a server sync or a [ZIP archive](/docs/se/uploads/#zip-archives). Albums you create by hand keep the name you type.

## Write your rules

Open **Renamer Rules** in the left menu.

<a href="/docs/img/se/renamer.webp" title="Open the full-size screenshot"><img src="/docs/img/se/renamer.webp" alt="The Renamer Rules page, with numbered markers: 1 the test box holding IMG_0423_harbour_lights.jpg, 2 the Original and Result boxes, the result reading Harbour Lights.jpg, 3 three rules: Drop the camera prefix (regex, photos), Underscores to spaces (all, photos and albums), Capitalise each word (ucwords, photos and albums)." width="1040" height="500" loading="lazy" /></a>

1. **Test** your rules: type a file name in the box at the top. **Apply photo rules** and **Apply album rules** choose which rules to try.
2. **Original** and **Result** show what your rules make of it.
3. Your **rules**, in the order they run. Each one says whether it applies to **Photo** titles, **Album** titles or both, and shows its pattern.

**Create Renamer Rule** opens the rule editor: a **Rule Name**, a **Description**, the **Mode**, the **Pattern** and **Replacement** when the mode needs them, the **Order** (1 runs first), whether it is **Enabled**, and whether it applies to photos, albums or both.

| Mode | What it does | Example |
|---|---|---|
| **First occurrence** | Replaces the first occurrence of the pattern | `IMG_` by nothing |
| **All occurrences** | Replaces every occurrence | `_` by a space |
| **Regular expression** | Replaces what the regular expression matches (PHP syntax, with delimiters) | `/^(IMG\|DSC)_\d+_?/` by nothing |
| **Trim whitespace** | Removes spaces at both ends | |
| **lowercase** | Lowercases the title | |
| **UPPERCASE** | Uppercases the title | |
| **Uppercase Each Word** | Capitalises each word | *harbour lights* → *Harbour Lights* |
| **Uppercase first letter** | Capitalises the first letter only | *harbour lights* → *Harbour lights* |

A rule that fails, such as a malformed regular expression, leaves the title as it is.

Rules apply to uploads that do not come with a title of their own. For an upload by a visitor, the rules of the album's owner apply.

## Rename what is already there

Rules also clean up the titles already in your library:

- in an album, click the pencil button of the album header, **Apply Renamer Rules**;
- on photos or albums, right-click and choose **Apply Renamer** (or **Apply Renamer to Selected** for a selection).

<img src="/docs/img/se/renamer-apply.webp" alt="The Preview Changes step of Apply Renamer Rules: seven photo titles of the Mountains album, the original crossed out and the new title next to it (Peak Above the Lake becomes Peak Above The Lake), 7 items will be renamed, and the Back and Apply buttons." width="560" height="465" loading="lazy" />

Pick the rules to use (all are ticked), the **Target** (**Photos** or **Albums**) and the **Scope**: **Current**, the photos of this album or its direct sub-albums, or **Descendants**, everything below it. **Preview** lists the changes; **Apply** makes them.

Check the preview: in the example above, **Uppercase Each Word** also capitalises small words such as *the*.

## Rules for everyone

Each user has their own rules. To apply yours to every user, turn on **Enforce renamer rules**: the rules of the installation's owner then apply to everyone, and users who are not admins no longer see the Renamer Rules page. Alternatively, keep each user's rules and run yours around them, with **Enforce renamer rules before user rules** and **Enforce renamer rules after user rules**.

:::note
Renaming at import can stop a later sync of the same folders from quickly recognising the photos and albums it already imported.
:::
