---
title: How to install manually
order: 11
---

# How to install manually

Use this when the
[install script](../getting-started/installation.md) doesn't fit — e.g.
installing on another machine or loading a local build.

## From a release package

Download the artifact for your browser from the
[downloads](https://hieudoanm.github.io/companion.hacker.news/downloads/)
page or the
[latest release](https://github.com/hieudoanm/companion.hacker.news/releases/latest).
Extension artifacts are named
`extension-browser-hacker-news-v{2,3}.{zip,xpi}` and `extension-browser-hacker-news-v3.crx`.

### Chromium — `.crx`

1. Open `chrome://extensions` (or `edge://extensions`, `brave://extensions`).
2. Enable **Developer mode** (top-right toggle).
3. Drag the `.crx` onto the page, or use **Load unpacked** with the
   unzipped `.zip` instead.

### Chromium — `.zip` (unpacked)

1. Unzip `extension-browser-hacker-news-v3.zip` anywhere permanent.
2. `chrome://extensions` → Developer mode → **Load unpacked** → select the
   folder containing `manifest.json`.

### Firefox — `.xpi` (MV3, recommended)

1. Open the `.xpi` file — Firefox offers to install it.
2. Confirm on the permissions prompt. Requires Firefox ≥ 109.

### Firefox — `.zip` (MV2, legacy)

1. Unzip `extension-browser-hacker-news-v2.zip`.
2. `about:debugging` → **This Firefox** → **Load Temporary Add-on** →
   select `manifest.json`.

> [!NOTE]
> Temporary add-ons are removed when Firefox restarts. For a permanent MV2
> install, use Firefox's `xpinstall.signatures.required` workaround or
> prefer the `.xpi`.

## From a local build

```sh
pnpm --filter @companion.hacker.news/browser build   # → typescript/dist/v2 + dist/v3
```

Then load `typescript/dist/v3` (MV3) or `typescript/dist/v2` (MV2) unpacked via the steps above.
`pnpm --filter @companion.hacker.news/browser package` produces the release artifacts.
