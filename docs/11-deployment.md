# 11 — Deployment

- **Extension:** `make package` → `download/*.{zip,xpi,crx}`; CI also packages
  the Safari `.zip`. Artifacts are attached to GitHub Releases, and
  `scripts/install.sh` fetches them (`--chrome`, `--firefox`, `--legacy`,
  `--all`).
- **Landing:** `pnpm build` → `out/` → GitHub Pages at
  `https://hieudoanm.github.io/companion.hacker.news/` via
  `.github/workflows/ci-landing.yaml`.
- **Mobile:** `.github/workflows/ci-cross-tauri.yaml` builds the self-contained
  Tauri app → debug Android APK and unsigned iOS `.xcarchive` artifacts.
- **Release assembly:** `.github/workflows/ci-release.yaml` is manually
  dispatched to collect browser/mobile artifacts and publish the rolling
  `latest` release.
