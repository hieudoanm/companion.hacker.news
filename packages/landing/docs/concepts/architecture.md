---
title: Architecture
order: 20
---

# Architecture

Hacker News Companion is one repo, three surfaces: a browser extension, a
static site (posts + API docs), and Tauri mobile shells.

## Browser extension

The smallest of the three — a single content script that injects a
stylesheet and rebuilds the login/forgot pages into cards.

| Piece            | Role                                                                                                            |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| `content` script | Matches `news.ycombinator.com/login` + `/forgot`, injects bundled CSS, restructures the DOM into centered cards |
| `manifest v2/v3` | Two builds from one source — MV3 for Chrome/Edge/Firefox ≥ 109, MV2 for legacy                                  |

No background worker, no popup, no network requests, no remote code — the
stylesheet ships inside the extension bundle.

## Landing site (`packages/landing`)

Next.js 16 static export (`output: "export"`) → GitHub Pages:

- `/` — product page
- `/posts/` — live HN lists. `src/lib/posts.ts` is a client for the public
  Hacker News Firebase API; fetching happens in `PostsClient` at runtime so
  the static export never depends on the API at build time.
- `/swagger/` — interactive OpenAPI docs (`swagger-ui-react`) for the
  site's API surface, spec in `public/openapi/`.
- `/downloads/` — release assets for extension + mobile.

## Mobile (`packages/apps/mobile/tauri`)

A Tauri 2 shell in `packages/apps/mobile/tauri` wraps the exported `out/`
for Android/iOS — the same static site, no separate app codebase.
`TAURI_BUILD=1` disables the Pages `basePath` for native builds. CI's
`mobile-tauri` job produces `hacker-news-android.apk` and
`hacker-news-ios.zip`.

## Data flow

```
news.ycombinator.com/login
        │  content script (matched URL only)
        ▼
   bundled stylesheet + DOM rebuild → styled cards

/posts page
        │  PostsClient (browser)
        ▼
   hacker-news.firebaseio.com/v0  →  top/new/best/ask lists
```

## Permissions surface

- Host permissions: `news.ycombinator.com` only (the two auth paths).
- No `downloads`, `storage`, or `tabs` usage — the extension is purely
  presentational.
