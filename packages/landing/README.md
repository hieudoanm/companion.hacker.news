# @hackernews/landing

Static landing site for [Hacker News](https://news.ycombinator.com) tools:

- `/` — project overview
- `/downloads` — browser extension artifacts (zip/xpi/crx) and mobile app
  builds (apk/zip) from GitHub Releases

Built with Next.js 16 (App Router) + Tailwind CSS 4 + DaisyUI, exported as
static files.

## Mobile app (Tauri)

The Android/iOS app is a self-contained Next.js app + Tauri 2 shell in
`packages/apps/mobile/tauri` (`@hackernews/mobile`) — it owns the story feeds (`/`, `/[type]`) and does **not** consume this package's `out/`. See its `AGENTS.md`.

```bash
pnpm --filter @hackernews/mobile tauri:android:init   # once
pnpm --filter @hackernews/mobile tauri:android:dev    # needs Android SDK/NDK
pnpm --filter @hackernews/mobile tauri:ios:init       # once, macOS + Xcode
pnpm --filter @hackernews/mobile tauri:ios:dev
pnpm --filter @hackernews/mobile tauri:android:build  # release artifacts
pnpm --filter @hackernews/mobile tauri:ios:build
```

## Development

```bash
pnpm install
pnpm --filter @hackernews/landing dev     # http://localhost:3000
pnpm --filter @hackernews/landing build   # static export → out/
pnpm --filter @hackernews/landing test
```

Production builds assume the GitHub Pages base path `/companion.hacker.news` (see
`next.config.ts`); set `NEXT_PUBLIC_SITE_URL` to override the canonical origin.
