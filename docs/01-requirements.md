# 01 — Requirements

## Functional requirements

- **FR-1** Content script restyles `news.ycombinator.com/login`, `/forgot`,
  `/forget` with the orange-on-paper theme, card layout, light/dark/auto
  toggle.
- **FR-2** Purely presentational: no network requests, no remote code.
- **FR-3** Dual builds: MV3 (Chromium) and MV2 (Firefox/legacy) from one
  TypeScript source.
- **FR-4** Landing site routes: `/`, `/downloads`, `/posts` (live
  top/new/best mirror), `/swagger` (API docs).
- **FR-5** Mobile apps: Tauri shell around the landing site; CI publishes
  debug Android APK + unsigned iOS `.xcarchive` to `latest` release.
- **FR-6** Install scripts resolve `download/` artifacts for chrome,
  firefox, legacy.

## Non-functional requirements

- **NFR-1** Host permissions scoped to `news.ycombinator.com` only.
- **NFR-2** `pnpm typecheck`/`lint`/`test`/`build` green; extension
  `make build`/`package` produce both manifests and zip/xpi/crx.
- **NFR-3** Static export only for the landing site.
