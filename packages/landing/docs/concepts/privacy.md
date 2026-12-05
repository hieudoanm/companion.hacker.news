---
title: Privacy
order: 21
---

# Privacy

Every surface of companion.hacker.news is local or public-data only.

## Browser extension

- **Zero network requests** — the stylesheet is bundled; nothing is
  fetched, sent, or logged anywhere.
- **No remote code** — all CSS/JS ships inside the extension package.
- **No storage** — no cookies, no `storage` API usage, no identifiers.
- **Two URLs only** — the content script matches `/login` and `/forgot` on
  news.ycombinator.com; it cannot see or modify any other page.

## Posts page

- Fetches the **public** Hacker News Firebase API — the same unauthenticated
  endpoint every HN client uses. No account, no key, nothing personal is
  sent (it's a GET for public story lists).
- Runs entirely in your browser; the static site itself has no backend.

## Mobile apps

The Tauri shells wrap the same static site — same public-data fetches,
same zero telemetry.

## Downloads folder / data stored

Nothing. The extension stores no state at all; the site stores nothing
beyond standard browser cache.
