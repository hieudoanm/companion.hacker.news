# hacker.news

Tools for [Hacker News](https://news.ycombinator.com): a browser extension that
prettifies the login and password-reset pages, and a static landing site with
downloads and a live mirror of the top posts.

## Packages

| Package                        | Description                                                 |
| ------------------------------ | ----------------------------------------------------------- |
| `packages/extensions/browsers` | Manifest V2/V3 browser extension for `news.ycombinator.com` |
| `packages/landing`             | Next.js static site (`/`, `/downloads`, `/posts`)           |

## Development

```bash
pnpm install
pnpm --filter @hackernews/landing dev
pnpm --filter @hackernews/browser package
```

See [AGENTS.md](AGENTS.md) for repository conventions.
