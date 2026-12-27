---
title: Privacy
order: 21
---

# Privacy

Every surface of Hacker News Companion is local or public-data only.

## Browser extension

- **Zero network requests** — the stylesheet is bundled; nothing is
  fetched, sent, or logged anywhere.
- **No remote code** — all CSS/JS ships inside the extension package.
- **No extension storage API** — no cookies, no `chrome.storage` usage, no
  identifiers. The optional theme preference is kept in page-local
  `localStorage` on news.ycombinator.com.
- **Three URLs only** — the content script matches `/login`, `/forgot`,
  and `/forget` on news.ycombinator.com; it cannot see or modify any other
  page.

## Posts feed (mobile app)

- Fetches the **public** Hacker News Firebase API — the same unauthenticated
  endpoint every HN client uses. No account, no key, nothing personal is
  sent (it's a GET for public story lists).
- Runs entirely inside the app; there is no backend.

## Mobile apps

The Tauri app in `packages/apps/mobile/tauri` contains the Posts reader —
same public-data fetches, same zero telemetry.

## Downloads folder / data stored

The extension stores only the optional light/dark/auto theme preference in
page-local `localStorage`; the site stores nothing beyond standard browser
cache.
