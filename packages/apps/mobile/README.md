# packages/apps/mobile — Hacker News Companion mobile app

Mobile app package for the Hacker News Companion: a self-contained Next.js 16
static export (live HN story reader) wrapped by a Tauri 2 shell for
Android/iOS/desktop. See `tauri/AGENTS.md` for package conventions.

## Layout

- `tauri/` (`@hacker.news.companion/mobile`) — the app itself:
  - `src/app/` — routes: `/` feed picker; `/[type]/` live lists
    (top/new/best/ask/show/job)
  - `src/lib/posts.ts` — Hacker News Firebase API client
    (`hacker-news.firebaseio.com/v0`), fetched client-side
  - `src-tauri/` — Tauri v2 host (`gen/` committed, `target/` gitignored);
    product name "Hacker News Companion", identifier
    `io.github.hieudoanm.companion.hacker.news`
  - `public/` — PWA assets (manifest, icons)

## Commands

Run from `packages/apps/mobile/tauri` (or via
`pnpm --filter @hacker.news.companion/mobile`):

```bash
pnpm dev                        # Next.js dev server on :3100 (matches tauri devUrl)
pnpm build                      # static export -> out/
pnpm tauri:dev                  # Tauri shell against the dev server
pnpm tauri:android:{init,dev,build}   # requires Android SDK + NDK
pnpm tauri:ios:{init,dev,build}       # requires macOS + Xcode
pnpm lint && pnpm typecheck && pnpm test
```

## Conventions

- Fetching happens client-side — the static export never depends on the HN API
  at build time.
- No base path: `frontendDist: ../out`, `devUrl: http://localhost:3100`.
- The marketing site lives in `packages/landing`; shared-looking code (theme,
  fonts) is intentionally duplicated — do not import across packages.
