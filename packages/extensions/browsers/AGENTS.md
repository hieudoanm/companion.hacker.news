# Hacker News Browser extension

Scope: `packages/extensions/browsers/**`. Follow the repository-level
`AGENTS.md` first.

## Structure

- `typescript/` — WebExtension package, esbuild builds, tests, packaging scripts
  and manifests.
- `typescript/src/content/index.ts` — entry point: `beautify()` regroups the
  bare HN markup (`<b>` headings + forms + links) into cards and injects the top
  bar, shell, and footnote, then mounts the floating companion widget. Keep DOM
  manipulation here thin and idempotent (`data-hn-beautified` guard).
- `typescript/src/content/pages.ts` — target-page detection (`isTargetUrl`):
  only `news.ycombinator.com/login`, `/forgot`, and `/forget`.
- `typescript/src/content/styles.ts` — injected stylesheet (`HN_CSS`) using the
  official Hacker News palette (`#ff6600` orange, `#f6f6ef` paper) plus a
  `prefers-color-scheme: dark` variant and a manual `data-theme` override.
- `typescript/src/features/theme/theme.ts` — auto/light/dark theme state. Theme
  preference persists in `localStorage` under `hn-beautify-theme`; keep the key
  stable for existing users.
- `typescript/src/features/floating-widget/widget.ts` — generic Shadow DOM
  floating widget (back-to-top/refresh quick actions, primary action, toggles,
  status). There is no toolbar popup because the widget exposes controls
  in-page.
- `swift/` — SwiftUI host app, Safari web-extension handler and Xcode project.
- `swift/Resources/` — generated copy of `typescript/dist/v3`; do not edit it.
- `download/` — final shared artifacts:
  `extension-browser-hacker-news-v{2,3}.{zip,xpi}` plus the self-signed MV3
  `.crx` and Safari zip.
- Tests live in a `__tests__/` directory beside the unit they cover (for example
  `typescript/src/features/theme/__tests__/theme.test.ts`).

Dependency direction is artifact-based:
`typescript/src → typescript/dist/v3 → swift/Resources → Safari .appex/.app`.

## Commands

Run from `packages/extensions/browsers`:

```bash
make build          # esbuild + assemble typescript/dist/v2 + typescript/dist/v3
make package        # + download zip/xpi for v2/v3 and the self-signed v3 crx
make safari         # refresh TypeScript build, copy to swift/Resources, xcodebuild
```

TypeScript package commands (run inside `typescript/` or through the root
Makefile delegates):

```bash
pnpm run typecheck       # tsc --noEmit (strict)
pnpm run test:coverage   # vitest, 80% coverage thresholds
pnpm run lint:check      # eslint without --fix
pnpm run format:check    # prettier
```

## Conventions

- Manifests live in `typescript/public/manifest/v2|v3/`; the TypeScript Makefile
  assembles `typescript/dist/v2` and `typescript/dist/v3` with the bundled
  `content.js`. Keep both manifests in sync (matches, name, version,
  `browser_specific_settings.gecko.id`).
- Packaged artifact names are fixed:
  `extension-browser-hacker-news-v2|v3.{zip,xpi}` plus the self-signed
  `extension-browser-hacker-news-v3.crx` in `download/` — the landing site's
  `/downloads` page links to these names on GitHub Releases.
- The extension must not make network requests or load remote scripts; it is a
  pure presentational content script.
- Use the `@/` import alias for `typescript/src/` modules rather than relative
  parent imports; the alias is configured in `typescript/tsconfig.json` and
  Vitest.
- Swift packaging consumes only `typescript/dist/v3`. Do not make Xcode depend
  on TypeScript sources, and do not edit generated `swift/Resources` files.

## Validation

```bash
pnpm --filter @hacker.news.companion/browser typecheck
pnpm --filter @hacker.news.companion/browser lint
pnpm --filter @hacker.news.companion/browser test
pnpm --filter @hacker.news.companion/browser build
pnpm --filter @hacker.news.companion/browser package   # when touching manifests/packaging
```

Keep test coverage at or above 80%. Do not commit `typescript/dist/`,
`typescript/.build/`, `download/`, `typescript/coverage/`, or generated
`swift/Resources/` output.
