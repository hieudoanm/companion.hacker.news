# 04 — Architecture

See [`architecture.md`](architecture.md) for details.

- **`packages/extensions/browsers`** — webpack dual build. Content script
  injects themed CSS/DOM onto the three auth routes; background handles
  nothing network-bound; manifests per MV2/MV3 under `public/manifest/`.
- **`packages/landing`** — Next.js 16 static export. `/posts` fetches the
  public HN Firebase/Algolia API at build/request time per its data
  strategy; `/swagger` renders `public/openapi/hacker.news.yaml`.
- **Tauri shell** — `packages/landing` doubles as the mobile app shell;
  CI builds debug APK + unsigned xcarchive.
- **`scripts/`** — `install.sh`/`install-local.sh` resolve
  `download/*.{zip,xpi,crx}` artifacts (shared naming contract).
