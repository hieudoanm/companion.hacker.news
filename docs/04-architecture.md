# 04 — Architecture

- **`packages/extensions/browsers`** — artifact-oriented extension workspace.
  `typescript/` owns the esbuild dual build, content script, tests and
  manifests; `swift/` owns the Safari/Xcode wrapper. The content script injects
  themed CSS/DOM onto the three auth routes and mounts the floating control
  widget; there is no background worker or toolbar popup. Manifests per MV2/MV3
  live under `typescript/public/manifest/`.
- **`packages/landing`** — Next.js 16 static export for the marketing site,
  documentation, downloads, and `/swagger`; the OpenAPI YAML in
  `public/openapi/companion.hacker.news.yaml` documents the official HN Firebase
  API.
- **`packages/apps/mobile/tauri`** — self-contained Next.js 16 static export
  with a live HN story reader, wrapped in a Tauri 2 shell for Android/iOS. It
  does not consume the landing site's `out/`.
- **`scripts/`** — `install.sh`/`install-local.sh` resolve
  `download/*.{zip,xpi,crx}` artifacts (shared naming contract).

---

## Packages

| Package                        | Role                                                           |
| ------------------------------ | -------------------------------------------------------------- |
| `packages/extensions/browsers` | HN Companion (`typescript/` esbuild + `swift/` Safari wrapper) |
| `packages/landing`             | Next.js 16 static marketing/docs/downloads site                |
| `packages/apps/mobile/tauri`   | Next.js 16 HN reader + Tauri 2 mobile shell                    |

## Extension design

```
news.ycombinator.com/{login,forgot,forget}
   │ content.js (document_idle)
   ▼
match route → inject themed stylesheet + restructure DOM to card layout
   │
   ▼
floating widget: quick actions + theme control (light/dark/auto) → localStorage
```

- **Presentational only:** no `fetch`, no remote scripts — the content script
  ships all CSS/DOM changes inline.
- **Dual manifests:** `typescript/public/manifest/v2` (Firefox/legacy) and `v3`
  (Chromium/modern Firefox) share the same bundled JS.

## Landing architecture

- Static export (`output: "export"`) deployed to GitHub Pages.
- `/docs` renders local Markdown documentation; `/api/search-index` is a static
  JSON route used by docs search.
- `/swagger` renders the committed OpenAPI YAML for the official HN Firebase
  API.

## Mobile architecture

- `/` is the feed picker; `/[type]` renders top/new/best/ask/show/job lists.
- `PostsClient` fetches `hacker-news.firebaseio.com/v0` in the WebView at
  runtime, so static export never depends on the HN API at build time.
- Tauri uses `frontendDist: ../out` and `devUrl: http://localhost:3100`.

## Shared contracts

- Browser artifact names (`*.zip|*.xpi|*.crx`) shared by the TypeScript
  Makefile, `scripts/install*.sh`, and `packages/landing/src/lib/downloads.ts`.
- Mobile artifact names (`hacker-news-android.apk`, `hacker-news-ios.zip`)
  shared by CI and the downloads page.
