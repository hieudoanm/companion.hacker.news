# AGENTS.md — @companion.hacker.news/tauri

The Hacker News Companion mobile app: a self-contained Next.js 16 static export
(live HN story reader) wrapped by a Tauri 2 shell for Android/iOS.

## Structure

- `src/app/` — routes: `/` feed picker; `/[type]/` live lists
  (top/new/best/ask/show/job)
- `src/components/posts/` — `PostsClient` (client-side fetch) + `StoryTypeNav`
- `src/components/molecules/SectionHead.tsx` — shared section header
- `src/lib/posts.ts` — Hacker News Firebase API client
  (`hacker-news.firebaseio.com/v0`)
- `src/lib/site.ts` — app name/URL constants
- `src-tauri/` — Tauri v2 host (`hacker-news` crate); `gen/` is committed,
  `target/` is gitignored
- `public/` — PWA assets (manifest, icons)

## Commands

```bash
pnpm dev                  # Next dev on :3100 (matches tauri devUrl)
pnpm build                # static export -> out/
pnpm tauri:dev            # Tauri shell against the dev server
pnpm tauri:android:{init,dev,build}  # requires Android SDK + NDK
pnpm tauri:ios:{init,dev,build}      # requires macOS + Xcode
pnpm lint && pnpm typecheck && pnpm test
pnpm e2e:screenshots  # capture production screenshots into screenshots/ (run `pnpm build` first)
```

## Conventions

- Fetching happens client-side in `PostsClient` — the static export never
  depends on the HN API at build time.
- No base path: `frontendDist: ../out`, `devUrl: http://localhost:3100`.
- The marketing site lives in `packages/landing`; do not import from it —
  shared-looking code (theme, fonts) is intentionally duplicated.
- iOS CI produces an unsigned xcarchive; signing secrets are never committed.
