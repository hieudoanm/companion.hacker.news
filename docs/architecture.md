# Architecture — hacker.news

## Packages

| Package                        | Role                                                    |
| ------------------------------ | ------------------------------------------------------- |
| `packages/extensions/browsers` | Sign-in Beautifier (webpack → dist/v2 MV2, dist/v3 MV3) |
| `packages/landing`             | Next.js 16 static site + Tauri mobile shell             |

## Extension design

```
news.ycombinator.com/{login,forgot,forget}
   │ content.js (document_idle)
   ▼
match route → inject themed stylesheet + restructure DOM to card layout
   │
   ▼
theme toggle (light/dark/auto) → chrome.storage.sync
```

- **Presentational only:** no `fetch`, no remote scripts — the content
  script ships all CSS/DOM changes inline.
- **Dual manifests:** `public/manifest/v2` (Firefox) and `v3` (Chromium)
  share the same bundled JS.

## Landing architecture

- Static export (`output: "export"`); `/posts` reads public HN APIs;
  `/swagger` renders the committed OpenAPI YAML.
- Tauri shell wraps `out/` for mobile builds — the site and the app are
  the same artifact.

## Shared contracts

- Artifact names (`*.zip|*.xpi|*.crx`) shared by Makefile,
  `scripts/install*.sh`, and `packages/landing/src/lib/downloads.ts`.
