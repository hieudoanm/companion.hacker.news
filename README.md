# Hacker News Companion

[![CI](https://github.com/hieudoanm/companion.hacker.news/actions/workflows/ci.yaml/badge.svg?branch=master)](https://github.com/hieudoanm/companion.hacker.news/actions/workflows/ci.yaml?branch=master)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Topics: `hacker-news`, `browser-extension`, `nextjs`, `tauri`

Tools for [Hacker News](https://news.ycombinator.com): a browser extension that
prettifies the login and password-reset pages, Tauri mobile apps with a live
mirror of the top posts, and a static site with downloads and API docs.

![Hacker News Companion — Hacker News tools](assets/branding/png/og.png)

**Live demo:** <https://hieudoanm.github.io/companion.hacker.news/>

## Screenshots

![Hacker News Companion in action — the sign-in page restyled into the orange-on-paper card layout, with floating theme control](assets/demo/hacker-news-companion-demo.gif)

![Posts](packages/landing/screenshots/01-posts.png)

|                                                                  |                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------- |
| ![Swagger API docs](packages/landing/screenshots/02-swagger.png) | ![Landing](packages/landing/screenshots/00-home.png) |

## Features

- **Hacker News Companion extension** — Manifest V2 + V3 builds that restyle
  `news.ycombinator.com/login`, `/forgot`, and `/forget` with the official
  orange-on-paper theme and card layout. A floating in-page widget exposes quick
  actions and the light/dark/auto theme control. Pure presentational content
  script: no network requests, no remote code.
- **Landing site** — static Next.js export with `/downloads` and `/swagger` API
  docs, deployed to GitHub Pages.
- **Mobile apps** — a self-contained Next.js posts reader wrapped in a Tauri
  shell; CI publishes a debug Android APK and an unsigned iOS `.xcarchive` to
  the rolling `latest` release.

## Repository layout

```text
packages/
  extensions/browsers/   # typescript/ WebExtension + swift/ Safari wrapper
  apps/mobile/tauri/     # self-contained HN reader + Tauri shell
  landing/               # Next.js static site
scripts/                 # install.sh (prebuilt release) / install-local.sh
assets/                  # branding (svg → png via svg-to-png.sh)
```

## Get started

Install the extension from the latest release:

```bash
curl -fsSL https://raw.githubusercontent.com/hieudoanm/companion.hacker.news/master/scripts/install.sh | bash

# or build + install from a local checkout
./scripts/install-local.sh
```

Both accept `--chrome` (default), `--firefox`, `--legacy`, and `--all`.

## Development

```bash
pnpm install
pnpm landing:dev        # landing site on :3000
pnpm extension:build    # extension → typescript/dist/v2 + dist/v3
pnpm extension:package  # also produces download/*.zip + *.xpi + *.crx
```

Checks (also run by CI and the Husky pre-commit hook):

```bash
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

The mobile Tauri shell lives in `packages/apps/mobile/tauri` — see
[`packages/apps/mobile/tauri/AGENTS.md`](packages/apps/mobile/tauri/AGENTS.md)
for the `pnpm --filter @hacker.news.companion/mobile tauri:*` commands.

## Documentation

- [Site & docs](https://hieudoanm.github.io/companion.hacker.news/)
- [Extension README](packages/extensions/browsers/README.md)
- [Agent/contributor guide](AGENTS.md) · [Contributing](CONTRIBUTING.md)

## License

[MIT](LICENSE)
