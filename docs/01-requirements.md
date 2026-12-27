# 01 — Requirements

## Functional requirements

- **FR-1** Content script restyles `news.ycombinator.com/login`, `/forgot`,
  `/forget` with the orange-on-paper theme, card layout, and a floating widget
  exposing quick actions and light/dark/auto theme control.
- **FR-2** The extension is purely presentational: no network requests and no
  remote code.
- **FR-3** Dual extension builds: MV3 (Chromium/modern Firefox) and MV2
  (Firefox/legacy) from one TypeScript source.
- **FR-4** Landing site routes: `/`, `/downloads`, `/docs`, and `/swagger`
  (interactive docs for the official Hacker News Firebase API).
- **FR-5** Mobile apps: a self-contained Next.js story reader (`/` feed picker,
  `/[type]` live top/new/best/ask/show/job lists) wrapped in a Tauri 2 shell; CI
  publishes a debug Android APK and unsigned iOS `.xcarchive` to the `latest`
  release.
- **FR-6** Install scripts resolve `download/` artifacts for chrome, firefox,
  legacy.

## Non-functional requirements

- **NFR-1** Extension page access scoped to the three auth paths on
  `news.ycombinator.com`.
- **NFR-2** `pnpm typecheck`/`lint`/`test`/`build` green; extension
  `make build`/`package` produce both manifests and zip/xpi/crx.
- **NFR-3** Static export only for the landing and mobile web frontends.
