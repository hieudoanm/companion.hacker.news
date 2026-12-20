# AGENTS.md — @hackernews/mobile

Tauri 2 shell that wraps the `@hackernews/landing` static export for
Android/iOS — the same site, no separate app codebase.

## Structure

- `src-tauri/` — Tauri v2 host (`hacker-news` crate); `gen/` and `target/`
  are generated/gitignored
- `tauri.conf.json` — `frontendDist: ../../../../landing/out`,
  `devUrl: http://localhost:3000`; `beforeDevCommand` runs
  `pnpm --filter @hackernews/landing dev`, `beforeBuildCommand` runs
  `TAURI_BUILD=1 pnpm --filter @hackernews/landing build` (drops the Pages
  `basePath` for native builds)

## Commands

```bash
pnpm --filter @hackernews/mobile tauri:dev             # shell against landing :3000
pnpm --filter @hackernews/mobile tauri:android:{init,dev,build}  # SDK + NDK
pnpm --filter @hackernews/mobile tauri:ios:{init,dev,build}      # macOS + Xcode
```

## Conventions

- There is no frontend code here — this package only owns the native shell.
  UI changes belong in `packages/landing`.
- CI (`.github/workflows/ci-mobile.yaml`) builds `hacker-news-android.apk`
  and `hacker-news-ios.zip` from this directory.
