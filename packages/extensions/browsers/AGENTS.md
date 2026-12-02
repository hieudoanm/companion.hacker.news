# Hacker News Browser extension

Scope: `packages/extensions/browsers/**`. Follow the repository-level `AGENTS.md` first.

## Structure

- `src/content/index.ts` — entry point: `beautify()` regroups the bare HN markup
  (`<b>` headings + forms + links) into cards and injects the top bar (with
  theme toggle), shell, and footnote. Theme preference persists in
  `localStorage` under `hn-beautify-theme` (`auto`/`light`/`dark`). Keep DOM
  manipulation here thin and idempotent (`data-hn-beautified` guard).
- `src/content/pages.ts` — target-page detection (`isTargetUrl`): only
  `news.ycombinator.com/login`, `/forgot`, and `/forget`.
- `src/content/styles.ts` — injected stylesheet (`HN_CSS`) using the official
  Hacker News palette (`#ff6600` orange, `#f6f6ef` paper) plus a
  `prefers-color-scheme: dark` variant and a manual `data-theme` override for
  the toggle.

## Conventions

- Manifests live in `public/manifest/v2|v3/`; the Makefile assembles `dist/v2`
  and `dist/v3` with the bundled `content.js`. Keep both manifests in sync
  (matches, name, version, `browser_specific_settings.gecko.id`).
- Packaged artifact names are fixed: `extension-browser-hacker-news-v2|v3.{zip,xpi}`
  plus the self-signed `extension-browser-hacker-news-v3.crx` in `download/` —
  the landing site's `/downloads` page links to these names on GitHub Releases.
- The extension must not make network requests or load remote scripts; it is a
  pure presentational content script.

## Validation

```bash
pnpm --filter @hackernews/browser typecheck
pnpm --filter @hackernews/browser lint
pnpm --filter @hackernews/browser test
pnpm --filter @hackernews/browser build
pnpm --filter @hackernews/browser package   # when touching manifests/packaging
```

Keep test coverage at or above 80%. Do not commit `dist/`, `.build/`, `download/`, or `coverage/` output.
