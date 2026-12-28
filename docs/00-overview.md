# 00 — Overview

Product vision and scope for Hacker News Companion.

- **What it is:** a toolbox for news.ycombinator.com — (1) a browser extension
  restyling the login/forgot/forget pages; (2) a static Next.js landing site
  with product information, documentation, downloads, and `/swagger` API docs;
  (3) self-contained Tauri mobile apps with a live HN story reader.
- **Why it exists:** the HN auth pages are barebones; the extension gives them
  the official orange-on-paper identity; the site aggregates tools, and the
  mobile apps make public HN feeds easy to browse.
- **Surfaces:** `packages/extensions/browsers` (`typescript/` esbuild dual build
  → `typescript/dist/v2` MV2 + `typescript/dist/v3` MV3, `swift/` Safari
  wrapper), `packages/landing` (Next.js static export),
  `packages/apps/mobile/tauri` (Next.js reader + Tauri 2 shell),
  `scripts/install*.sh`, `assets/`.
- **Scope boundary:** the extension makes no network requests and loads no
  remote code; mobile apps read only public HN API data and ship as
  debug/unsigned builds.
