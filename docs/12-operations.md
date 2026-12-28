# 12 — Operations

- **HN DOM drift:** the auth pages are stable but minimal — if HN changes
  markup, the content script's selectors/theme injection need updating; keep the
  script defensive (no-ops rather than breakage).
- **API changes:** the mobile story reader depends on the public HN Firebase
  API; handle item shape changes defensively and keep API responses narrowed as
  untrusted input.
- **Artifact naming:** `download/` filenames are the install-script contract —
  keep the TypeScript Makefile, `lib/downloads.ts`, and `install.sh` in sync.
- **Mobile builds:** APK is debug-signed; iOS archive is unsigned — sideloading
  only, not store-ready.
- **Rollback:** Pages redeploys from `master`; extension users pin releases.

---

## Build & test

```bash
pnpm install
pnpm --filter @hacker.news.companion/landing dev       # :3000
pnpm --filter @hacker.news.companion/mobile dev        # mobile reader on :3100
pnpm --filter @hacker.news.companion/browser build     # typescript/dist/v2 + dist/v3
pnpm --filter @hacker.news.companion/browser package   # + download artifacts
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

## Install the extension

```bash
./scripts/install.sh [--chrome|--firefox|--legacy|--all] [DEST]
./scripts/install-local.sh …                # build from this checkout
```

## Releases & deploys

- Extension artifacts + mobile builds attach to the rolling `latest` GitHub
  release via CI.
- Landing deploys to GitHub Pages on `master` pushes.

## Debugging

- Extension: load `packages/extensions/browsers/typescript/dist/v3` unpacked;
  check `chrome://extensions` errors and the content-script console on the auth
  routes.
- Mobile posts: verify the app WebView can reach `hacker-news.firebaseio.com`;
  inspect `PostsClient` errors for failed or empty feeds.
- Mobile builds: inspect CI logs for the Tauri build; APK is debug-signed by
  design.

## Security

- Host access limited to the auth paths on `news.ycombinator.com`.
- No analytics, no remote code, no credential handling — the extension only
  restyles public auth pages.
