# 11 — Deployment

- **Extension:** `make package` → `download/*.{zip,xpi,crx}` attached to
  GitHub Releases; `scripts/install.sh` fetches them (`--chrome`,
  `--firefox`, `--legacy`, `--all`).
- **Landing:** `pnpm build` → `out/` → GitHub Pages at
  `https://hieudoanm.github.io/companion.hacker.news/`.
- **Mobile:** CI builds the Tauri shell → debug Android APK and unsigned
  iOS `.xcarchive` on the rolling `latest` release.
- **CI:** `.github/workflows/ci.yaml` — checks on push/PR, Pages deploy on
  `master`.
