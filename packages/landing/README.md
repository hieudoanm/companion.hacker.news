# @hacker.news.companion/landing

Static landing site for [Hacker News](https://news.ycombinator.com) tools:

- `/` — project overview
- `/downloads` — browser extension artifacts (zip/xpi/crx) and mobile app
  builds (apk/zip) from GitHub Releases

Built with Next.js 16 (App Router) + Tailwind CSS 4 + DaisyUI, exported as
static files.

## Mobile app (Tauri)

The Android/iOS app is a self-contained Next.js app + Tauri 2 shell in
`packages/apps/mobile/tauri` (`@hacker.news.companion/mobile`) — it owns the story feeds (`/`, `/[type]`) and does **not** consume this package's `out/`. See its `AGENTS.md`.

```bash
pnpm --filter @hacker.news.companion/mobile tauri:android:init   # once
pnpm --filter @hacker.news.companion/mobile tauri:android:dev    # needs Android SDK/NDK
pnpm --filter @hacker.news.companion/mobile tauri:ios:init       # once, macOS + Xcode
pnpm --filter @hacker.news.companion/mobile tauri:ios:dev
pnpm --filter @hacker.news.companion/mobile tauri:android:build  # release artifacts
pnpm --filter @hacker.news.companion/mobile tauri:ios:build
```

## Development

```bash
pnpm install
pnpm --filter @hacker.news.companion/landing dev     # http://localhost:3000
pnpm --filter @hacker.news.companion/landing build   # static export → out/
pnpm --filter @hacker.news.companion/landing test
```

Production builds assume the GitHub Pages base path `/companion.hacker.news` (see
`next.config.ts`); set `NEXT_PUBLIC_SITE_URL` to override the canonical origin.
