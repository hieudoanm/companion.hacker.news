# Hacker News tools

Browser extension, landing site, and mobile app for
[Hacker News](https://news.ycombinator.com).

## Structure

```text
companion.hacker.news/
├── packages/
│   ├── extensions/
│   │   └── browsers/        # typescript/ WebExtension + swift/ Safari wrapper
│   ├── apps/
│   │   └── mobile/tauri/    # Self-contained HN reader + Tauri 2 shell (Android/iOS)
│   └── landing/             # Next.js static site — home, /downloads, /docs, /swagger
```

## Commands

```bash
pnpm install
pnpm --filter @hacker.news.companion/landing dev      # landing site on :3000
pnpm --filter @hacker.news.companion/browser build    # extension → typescript/dist/v2 + dist/v3
pnpm --filter @hacker.news.companion/browser package  # also produces download/*.zip + *.xpi + *.crx
pnpm --filter @hacker.news.companion/mobile tauri:dev   # mobile shell (uses :3100)
```

## Validation

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Per-package conventions live in each package's `AGENTS.md`.
