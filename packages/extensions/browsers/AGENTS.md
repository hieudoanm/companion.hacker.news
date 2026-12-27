# Hacker News Browser extension

Scope: `packages/extensions/browsers/**`. Follow the repository-level `AGENTS.md` first.

## Structure

- `src/content/index.ts` — entry point: `beautify()` regroups the bare HN markup
  (`<b>` headings + forms + links) into cards and injects the top bar, shell,
  and footnote, then mounts the floating companion widget. Keep DOM
  manipulation here thin and idempotent (`data-hn-beautified` guard).
- `src/content/pages.ts` — target-page detection (`isTargetUrl`): only
  `news.ycombinator.com/login`, `/forgot`, and `/forget`.
- `src/content/styles.ts` — injected stylesheet (`HN_CSS`) using the official
  Hacker News palette (`#ff6600` orange, `#f6f6ef` paper) plus a
  `prefers-color-scheme: dark` variant and a manual `data-theme` override.
- `src/features/theme/theme.ts` — auto/light/dark theme state. Theme preference
  persists in `localStorage` under `hn-beautify-theme`; keep the key stable for
  existing users.
- `src/features/floating-widget/widget.ts` — generic Shadow DOM floating widget
  (back-to-top/refresh quick actions, primary action, toggles, status). There
  is no toolbar popup because the widget exposes controls in-page.
- Tests live in a `__tests__/` directory beside the unit they cover
  (for example `src/features/theme/__tests__/theme.test.ts`).

## Conventions

- Manifests live in `public/manifest/v2|v3/`; the Makefile assembles `dist/v2`
  and `dist/v3` with the bundled `content.js`. Keep both manifests in sync
  (matches, name, version, `browser_specific_settings.gecko.id`).
- Packaged artifact names are fixed: `extension-browser-hacker-news-v2|v3.{zip,xpi}`
  plus the self-signed `extension-browser-hacker-news-v3.crx` in `download/` —
  the landing site's `/downloads` page links to these names on GitHub Releases.
- The extension must not make network requests or load remote scripts; it is a
  pure presentational content script.
- Use the `@/` import alias for `src/` modules rather than relative parent
  imports; the alias is configured in `tsconfig.json` and Vitest.

## Validation

```bash
pnpm --filter @hacker.news.companion/browser typecheck
pnpm --filter @hacker.news.companion/browser lint
pnpm --filter @hacker.news.companion/browser test
pnpm --filter @hacker.news.companion/browser build
pnpm --filter @hacker.news.companion/browser package   # when touching manifests/packaging
```

Keep test coverage at or above 80%. Do not commit `dist/`, `.build/`, `download/`, or `coverage/` output.
