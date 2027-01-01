# @companion.hacker.news/landing

Static landing site for [Hacker News](https://news.ycombinator.com) tools:

- `/` — project overview
- `/downloads` — browser extension artifacts (zip/xpi/crx) and mobile app
  builds (apk/zip) from GitHub Releases

Built with Next.js 16 (App Router) + Tailwind CSS 4 + DaisyUI, exported as
static files.

## Mobile app (Tauri)

The Android/iOS app is a self-contained Next.js app + Tauri 2 shell in
`packages/apps/cross/tauri` (`@companion.hacker.news/tauri`) — it owns the story feeds (`/`, `/[type]`) and does **not** consume this package's `out/`. See its `AGENTS.md`.

```bash
pnpm --filter @companion.hacker.news/tauri tauri:android:init   # once
pnpm --filter @companion.hacker.news/tauri tauri:android:dev    # needs Android SDK/NDK
pnpm --filter @companion.hacker.news/tauri tauri:ios:init       # once, macOS + Xcode
pnpm --filter @companion.hacker.news/tauri tauri:ios:dev
pnpm --filter @companion.hacker.news/tauri tauri:android:build  # release artifacts
pnpm --filter @companion.hacker.news/tauri tauri:ios:build
```

## Development

```bash
pnpm install
pnpm --filter @companion.hacker.news/landing dev     # http://localhost:3000
pnpm --filter @companion.hacker.news/landing build   # static export → out/
pnpm --filter @companion.hacker.news/landing test
```

Production builds assume the GitHub Pages base path `/companion.hacker.news` (see
`next.config.ts`); set `NEXT_PUBLIC_SITE_URL` to override the canonical origin.
