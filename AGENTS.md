# Hacker News tools

Browser extension and landing site for [Hacker News](https://news.ycombinator.com).

## Structure

```text
companion.hacker.news/
├── packages/
│   ├── extensions/
│   │   └── browsers/  # Browser extension (MV2 + MV3) — prettifies HN sign-in pages
│   └── landing/       # Next.js static site — home, /downloads, /posts
```

## Commands

```bash
pnpm install
pnpm --filter @hackernews/landing dev      # landing site on :3000
pnpm --filter @hackernews/browser build    # extension → dist/v2 + dist/v3
pnpm --filter @hackernews/browser package  # also produces download/*.zip + *.xpi + *.crx
```

## Validation

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Per-package conventions live in each package's `AGENTS.md`.
