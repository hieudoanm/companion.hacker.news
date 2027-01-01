# packages/extensions — Hacker News Companion browser extension

`@companion.hacker.news/browser` — prettifies the bare Hacker News sign-in and
password-reset pages (`/login`, `/forgot`, `/forget`) into card-based pages with
a top bar, plus a floating widget for quick actions and theme control. Pure
presentational content script — no network requests, no remote scripts. See
`browsers/AGENTS.md` for details.

## Layout

- `browsers/typescript/src/content/index.ts` — `beautify()` entry: regroups HN
  markup into cards, injects top bar/shell/footnote, and mounts the widget;
  idempotent via `data-hn-beautified` guard
- `browsers/typescript/src/content/pages.ts` — target-page detection
  (`isTargetUrl`)
- `browsers/typescript/src/content/styles.ts` — injected `HN_CSS` stylesheet
  (official `#ff6600`/`#f6f6ef` palette + dark variant); theme persists in
  `localStorage` under `hn-beautify-theme` (`auto`/`light`/`dark`)
- `browsers/typescript/public/manifest/v2|v3/` — MV2 + MV3 manifests (kept in
  sync)
- `browsers/typescript/dist/v2` + `browsers/typescript/dist/v3` — built bundles
- `browsers/swift/` — Swift/Xcode Safari wrapper consuming only the generated
  MV3 artifact
- `browsers/download/` — packaged
  `extension-browser-hacker-news-v{2,3}.{zip,xpi}` plus self-signed `.crx` and
  Safari zip

## Commands

Run inside `browsers/`:

```bash
make typecheck && make test-coverage  # strict TS, 80% coverage threshold
make lint-check                       # eslint without --fix
make build                            # assemble typescript/dist/v2 + typescript/dist/v3
make package                          # + download/ artifacts
make safari                           # macOS Swift/Xcode wrapper package
```

The same TypeScript package commands remain available from the repository root
through `pnpm --filter @companion.hacker.news/browser`.

## Conventions

- Manifests in `typescript/public/manifest/v2|v3/` must stay in sync (matches,
  name, version, `browser_specific_settings.gecko.id`).
- Artifact names are fixed — the landing `/downloads` page links to them on
  GitHub Releases; do not rename.
- No network access or remote code — presentational content script only.
- Dependency direction is artifact-based:
  `typescript/src → typescript/dist/v3 → swift/Resources → Safari .appex/.app`.
