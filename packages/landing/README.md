# @hackernews/landing

Static landing site for [Hacker News](https://news.ycombinator.com) tools:

- `/` — project overview
- `/posts` — live top stories via the official Hacker News API, split by feed
  type (`/posts/top`, `/posts/new`, `/posts/best`, `/posts/ask`, `/posts/show`,
  `/posts/job`)
- `/downloads` — browser extension artifacts (zip/xpi/crx) and mobile app
  builds (apk/zip) from GitHub Releases

Built with Next.js 16 (App Router) + Tailwind CSS 4 + DaisyUI, exported as
static files.

## Mobile app (Tauri)

`src-tauri/` wraps the static export in a Tauri 2 shell for Android and iOS.

```bash
pnpm --filter @hackernews/landing tauri:android:init   # once
pnpm --filter @hackernews/landing tauri:android:dev    # needs Android SDK/NDK
pnpm --filter @hackernews/landing tauri:ios:init       # once, macOS + Xcode
pnpm --filter @hackernews/landing tauri:ios:dev
pnpm --filter @hackernews/landing tauri:android:build  # release artifacts
pnpm --filter @hackernews/landing tauri:ios:build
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
