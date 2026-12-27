# Hacker News Companion

A browser extension that prettifies the bare-bones
[Hacker News](https://news.ycombinator.com) **login** (`/login`) and
**password-reset** (`/forgot`) pages with a clean, on-brand style — the classic
`#ff6600` orange on `#f6f6ef` paper, card-based layout, styled inputs, and a
subtle dark mode.

## What it does

- Injects a stylesheet using the official Hacker News palette.
- Rebuilds the page into centered cards: one for _Login_, one for
  _Create Account_, and the _Reset your password_ form on `/forgot`.
- Adds a small brand bar and footnote; no network requests, no remote code.
- Exposes quick actions and the auto/light/dark theme control in a floating
  in-page widget, so there is no toolbar popup.

## Build

```bash
pnpm install                 # from the repo root
pnpm --filter @hacker.news.companion/browser build     # tsc typecheck + esbuild bundle + dist/
pnpm --filter @hacker.news.companion/browser package   # also produces download/*.zip + *.xpi + *.crx
```

`dist/v3/` is the Manifest V3 build (Chrome, Edge, Firefox ≥ 109). `dist/v2/` is
the Manifest V2 build for older browsers.

## Install (development)

- Chrome/Edge: `chrome://extensions` → enable Developer mode → "Load unpacked" →
  select `packages/extensions/browsers/dist/v3`.
- Firefox: `about:debugging` → "This Firefox" → "Load Temporary Add-on" → select
  `packages/extensions/browsers/dist/v3/manifest.json`.

## Test

```bash
pnpm --filter @hacker.news.companion/browser test
pnpm --filter @hacker.news.companion/browser test:coverage
pnpm --filter @hacker.news.companion/browser lint
pnpm --filter @hacker.news.companion/browser typecheck
```

Tests use Vitest + jsdom with v8 coverage enabled and 80% thresholds. Test files
live in a `__tests__/` directory beside the unit they cover.
