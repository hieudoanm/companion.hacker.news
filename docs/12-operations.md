# 12 — Operations

- **HN DOM drift:** the auth pages are stable but minimal — if HN changes
  markup, the content script's selectors/theme injection need updating;
  keep the script defensive (no-ops rather than breakage).
- **API changes:** `/posts` depends on the public HN APIs — Algolia is
  the resilient path; keep Firebase as fallback if used.
- **Artifact naming:** `download/` filenames are the install-script
  contract — keep Makefile, `lib/downloads.ts`, and `install.sh` in sync.
- **Mobile builds:** APK is debug-signed; iOS archive is unsigned —
  sideloading only, not store-ready.
- **Rollback:** Pages redeploys from `master`; extension users pin
  releases.

---

## Build & test

```bash
pnpm install
pnpm --filter @hackernews/landing dev       # :3000
pnpm --filter @hackernews/browser build     # dist/v2 + dist/v3
pnpm --filter @hackernews/browser package   # + download artifacts
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

## Install the extension

```bash
./scripts/install.sh [--chrome|--firefox|--legacy|--all] [DEST]
./scripts/install-local.sh …                # build from this checkout
```

## Releases & deploys

- Extension artifacts + mobile builds attach to the rolling `latest`
  GitHub release via CI.
- Landing deploys to GitHub Pages on `master` pushes.

## Debugging

- Extension: load `dist/v3` unpacked; check `chrome://extensions` errors
  and the content-script console on the auth routes.
- `/posts`: verify the HN API endpoint responds; Algolia is the primary.
- Mobile: CI logs for Tauri build; APK is debug-signed by design.

## Security

- Host permissions limited to `news.ycombinator.com`.
- No analytics, no remote code, no credential handling — the extension
  only restyles public auth pages.
