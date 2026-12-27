---
title: Quickstart
order: 1
---

# Quickstart

## Install the extension

Grab a package from the
[downloads](https://hieudoanm.github.io/companion.hacker.news/downloads/)
page, or run the install script:

```sh
curl -fsSL https://raw.githubusercontent.com/hieudoanm/companion.hacker.news/master/scripts/install.sh | bash
```

The script detects your browser and installs the right build — Chromium MV3
(`.zip`/`.crx`), Firefox MV3 (`.xpi`), or legacy MV2.

## See the beautified login page

1. Open [news.ycombinator.com/login](https://news.ycombinator.com/login) —
   or log out and revisit it.
2. Instead of the bare default page you get a styled card layout in the
   official Hacker News palette (`#ff6600` on `#f6f6ef`), with a brand bar
   and footnote. Use the floating widget for quick actions or to cycle the
   auto/light/dark theme. `/forgot` (password reset) gets the same treatment.

## Try the mobile app

Build the Tauri app (`pnpm --filter @hacker.news.companion/mobile tauri:dev`) — the
Posts section serves live top/new/best/ask lists fetched in the app from
the public Hacker News API. No account, no key.
