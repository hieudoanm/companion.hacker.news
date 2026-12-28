# Hacker News Companion

A browser extension that prettifies the bare-bones
[Hacker News](https://news.ycombinator.com) **login** (`/login`) and
**password-reset** (`/forgot`) pages with a clean, on-brand style — the classic
`#ff6600` orange on `#f6f6ef` paper, card-based layout, styled inputs, and a
subtle dark mode.

## What it does

- Injects a stylesheet using the official Hacker News palette.
- Rebuilds the page into centered cards: one for _Login_, one for _Create
  Account_, and the _Reset your password_ form on `/forgot`.
- Adds a small brand bar and footnote; no network requests, no remote code.
- Exposes quick actions and the auto/light/dark theme control in a floating
  in-page widget, so there is no toolbar popup.

## Build

```bash
pnpm install   # from the repo root
make build     # from packages/extensions/browsers: esbuild + typescript/dist/
make package   # also produces download/*.zip + *.xpi + *.crx
```

`typescript/dist/v3/` is the Manifest V3 build (Chrome, Edge, Firefox ≥ 109).
`typescript/dist/v2/` is the Manifest V2 build for older browsers.

## Install (development)

- Chrome/Edge: `chrome://extensions` → enable Developer mode → "Load unpacked" →
  select `packages/extensions/browsers/typescript/dist/v3`.
- Firefox: `about:debugging` → "This Firefox" → "Load Temporary Add-on" → select
  `packages/extensions/browsers/typescript/dist/v3/manifest.json`.

## Develop

Run inside `packages/extensions/browsers`:

```bash
make typecheck       # tsc --noEmit
make test-coverage   # vitest, 80% coverage thresholds
make lint-check      # eslint without --fix
make format-check    # prettier
make build           # assemble typescript/dist/v2 + typescript/dist/v3
make safari          # macOS: package the Swift/Safari wrapper
```

Tests use Vitest + jsdom with v8 coverage enabled and 80% thresholds. Test files
live in a `__tests__/` directory beside the unit they cover.

## Layout

```text
typescript/             WebExtension package (source, manifests, tests, esbuild)
  src/content/          route detection, DOM restructuring, injected styles
  src/features/         theme state and floating Shadow DOM widget
  public/manifest/      synchronized MV2 + MV3 manifests
  scripts/make-crx.py   self-signed CRX3 packager
  dist/v2 dist/v3       assembled extensions (generated, gitignored)
swift/                  SwiftUI host app + Safari web-extension wrapper
  Resources/            generated copy of typescript/dist/v3 — do not edit
download/               final shared zip/xpi/crx/Safari artifacts (gitignored)
```

Dependency direction is one-way and artifact-based:
`typescript/src → typescript/dist/v3 → swift/Resources → Safari .appex/.app`.
