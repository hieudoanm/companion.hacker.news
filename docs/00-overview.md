# 00 — Overview

Product vision and scope for `companion.hacker.news`.

- **What it is:** a toolbox for news.ycombinator.com — (1) **Sign-in
  Beautifier**, a browser extension restyling the login/forgot pages;
  (2) a static Next.js site with downloads, a live `/posts` mirror and
  `/swagger` API docs; (3) Tauri mobile apps wrapping the site.
- **Why it exists:** the HN auth pages are barebones; the extension gives
  them the official orange-on-paper identity; the site aggregates tools.
- **Surfaces:** `packages/extensions/browsers` (webpack dual build →
  `dist/v2` MV2 + `dist/v3` MV3), `packages/landing` (Next.js static
  export + Tauri shell), `scripts/install*.sh`, `assets/`.
- **Scope boundary:** presentational only — the extension makes no network
  requests and loads no remote code; mobile apps are debug/unsigned builds.
