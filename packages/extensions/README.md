# packages/extensions — Hacker News Companion browser extension

`@hacker.news.companion/browser` — prettifies the bare Hacker News sign-in and
password-reset pages (`/login`, `/forgot`, `/forget`) into card-based pages with
a top bar, plus a floating widget for quick actions and theme control. Pure
presentational content script — no network requests, no remote scripts. See
`browsers/AGENTS.md` for details.

## Layout

- `browsers/src/content/index.ts` — `beautify()` entry: regroups HN markup into
  cards, injects top bar/shell/footnote, and mounts the widget; idempotent via
  `data-hn-beautified` guard
- `browsers/src/content/pages.ts` — target-page detection (`isTargetUrl`)
- `browsers/src/content/styles.ts` — injected `HN_CSS` stylesheet (official
  `#ff6600`/`#f6f6ef` palette + dark variant); theme persists in `localStorage`
  under `hn-beautify-theme` (`auto`/`light`/`dark`)
- `browsers/public/manifest/v2|v3/` — MV2 + MV3 manifests (kept in sync)
- `browsers/dist/v2` + `dist/v3` — built bundles; `download/` — packaged
  `extension-browser-hacker-news-v{2,3}.{zip,xpi}` + self-signed `.crx`

## Commands

Run inside `browsers/` (or via `pnpm --filter @hacker.news.companion/browser`):

```bash
pnpm typecheck && pnpm lint && pnpm test   # 80% coverage threshold
pnpm build                                 # assemble dist/v2 + dist/v3
pnpm package                               # + download/ artifacts
```

## Conventions

- Manifests in `public/manifest/v2|v3/` must stay in sync (matches, name,
  version, `browser_specific_settings.gecko.id`).
- Artifact names are fixed — the landing `/downloads` page links to them on
  GitHub Releases; do not rename.
- No network access or remote code — presentational content script only.
