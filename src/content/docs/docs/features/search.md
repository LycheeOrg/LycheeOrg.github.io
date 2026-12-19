---
title: Search
description: Search for photos and albums across your Lychee library.
sidebar:
  order: 3
---

Lychee provides search functionality to quickly find photos and albums across your library.

## Search Capabilities

- Search by photo title, description, location, camera model and tags
- Search by album title, description and album tags
- Search by date, file type, aspect ratio, colour, rating and EXIF data with the modifiers below
- Search across your entire accessible library, or only inside an album and its sub-albums when the search is started from that album
- Use the advanced search form to build a query from individual fields instead of typing modifiers by hand

Search starts when you press the Search button. A query must have at least `search_minimum_length_required` characters (default `4`), and at most `search_result_limit` photos (default `300`) are returned. Sensitive photos are left out while `hide_nsfw_in_search` is on (default).

<a href="/docs/img/features/search.webp" title="Open the full-size screenshot"><img src="/docs/img/features/search.webp" alt="The search page: the query bridge, and the seven photos found." width="1440" height="400" loading="lazy" /></a>

## Search Syntax

Words are separated by spaces; put a phrase in double quotes to keep it together. All terms must match. A plain word matches photo titles, descriptions, locations, camera models and tags; add `*` at the end to match a prefix.

| Modifier | Example | Matches |
|:---------|:--------|:--------|
| `title:`, `description:`, `location:` | `title:sunset` | That field contains the value |
| `tag:` | `tag:beach`, `tag:bea*` | Photos (and albums) carrying that tag, exact or prefix |
| `date:` | `date:2024-05-01`, `date:>=2024-01-01` | Date taken (`YYYY-MM-DD`), with `<`, `<=`, `>`, `>=` or `=` |
| `type:` | `type:jpeg`, `type:video` | MIME type contains the value |
| `ratio:` | `ratio:landscape`, `ratio:>1.5` | `landscape`, `portrait`, `square`, or a comparison on width/height |
| `color:` / `colour:` | `colour:red`, `colour:#ff8800` | Photos with a palette colour close to a named or hex colour (needs colour extraction <span class="se-tag">SE</span>) |
| `make:`, `model:`, `lens:` | `make:canon` | Camera make, model, lens |
| `aperture:`, `iso:`, `shutter:`, `focal:` | `iso:100` | EXIF exposure values |
| `rating:avg:` / `rating:own:` | `rating:avg:>=4`, `rating:own:=5` | Average rating, or your own rating (logged-in users); an operator is required |
| `cull:` | `cull:picked`, `cull:rejected` | Pick/reject status |
| `label:` | `label:red` | Colour label `red`, `yellow`, `green` or `blue` |

`cull:` and `label:` only work while culling is enabled (`culling_enabled`) and for viewers allowed to see culling values (`culling_visibility`); setting picks, rejects and colour labels is a <span class="pro-tag">Pro</span> feature. For albums, `date:` applies to the album's creation date.

`ctrl`+`k` (`cmd`+`k` on macOS) also opens the [command palette](/docs/usage/getting-around/#the-command-palette), which finds albums and photos and jumps to pages.

## Public Search

Administrators can enable or disable public search to allow unauthenticated visitors to search through public albums (`search_public`, off by default).
