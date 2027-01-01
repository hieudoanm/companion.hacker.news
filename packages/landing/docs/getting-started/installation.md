---
title: Installation
order: 2
---

# Installation

The extension ships two manifest builds from the same source: **MV3** for
modern browsers and **MV2** for legacy Firefox.

## Install script (recommended)

```sh
curl -fsSL https://raw.githubusercontent.com/hieudoanm/companion.hacker.news/master/scripts/install.sh | bash
```

Flags: `--chrome`, `--firefox`, `--legacy`, `--all`, and an optional
destination directory. The script downloads the matching artifact from the
[latest release](https://github.com/hieudoanm/companion.hacker.news/releases/latest).

## Chromium (Chrome, Edge, Brave…)

- **`.crx`** — drag onto `chrome://extensions` (Developer mode on), or
- **`.zip`** — `chrome://extensions` → Developer mode → **Load unpacked** →
  select the unzipped folder.

## Firefox

- **`.xpi`** — open the file; Firefox installs it directly (recommended,
  MV3, requires Firefox ≥ 109).
- **`.zip` (MV2)** — `about:debugging` → **This Firefox** → **Load Temporary
  Add-on** → pick `manifest.json` inside the unzipped folder.

For permanent MV2 installation see
[how to install manually](../guides/how-to-install-manually.md).

## Mobile apps

The same product ships as Android (`hacker-news-android.apk`) and iOS
(`hacker-news-ios.zip`) builds — grab them from
[downloads](https://hieudoanm.github.io/companion.hacker.news/downloads/).

## Building from source

```sh
git clone https://github.com/hieudoanm/companion.hacker.news
cd companion.hacker.news
pnpm install
pnpm --filter @companion.hacker.news/browser build   # esbuild → typescript/dist/v2 + dist/v3
```

Load `typescript/dist/v3` (MV3) or `typescript/dist/v2` (MV2) unpacked as above.
`pnpm --filter @companion.hacker.news/browser package` produces the release artifacts.
