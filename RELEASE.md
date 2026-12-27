## Hacker News Companion — latest build

Hacker News tools built from `master`: a browser extension that prettifies the
sign-in pages, a static landing site, and Tauri mobile apps.

### Downloads

All files are attached to this release. Grab the ones you need:

#### Browser extension — Hacker News Companion

Rebuilds `news.ycombinator.com/login`, `/forgot`, and `/forget` into the
official orange-on-paper theme, with quick actions and a light/dark/auto theme
control in the floating in-page widget. Pure presentational content script — no
network requests, no remote code.

| Browser                       | Manifest | Asset                                       | Notes                                                   |
| ----------------------------- | -------- | ------------------------------------------- | ------------------------------------------------------- |
| Chrome, Edge, Brave, Chromium | V3       | [zip][dl-ext-v3-zip] / [crx][dl-ext-v3-crx] | load unpacked, or self-signed `.crx`                    |
| Firefox ≥ 109                 | V3       | [xpi][dl-ext-v3-xpi]                        | temporary add-on; unsigned XPIs need signing to persist |
| Older browsers                | V2       | [zip][dl-ext-v2-zip] / [xpi][dl-ext-v2-xpi] | for browsers without Manifest V3 support                |

#### Mobile — Tauri web apps

Self-contained HN story readers packaged as installable iOS/Android apps.

| Platform | Asset                    | Notes                                        |
| -------- | ------------------------ | -------------------------------------------- |
| Android  | [apk][dl-mobile-android] | debug build; allow "install unknown apps"    |
| iOS      | [zip][dl-mobile-ios]     | unsigned `.xcarchive`; open in Xcode to sign |

#### Landing site

Static export of `packages/landing` — already live at
<https://hieudoanm.github.io/companion.hacker.news/>; nothing to download.

### Quick start

```sh
# install the extension from this release (Chrome/Edge default)
curl -fsSL https://raw.githubusercontent.com/hieudoanm/companion.hacker.news/master/scripts/install.sh | bash

# or from a local checkout
./scripts/install-local.sh --all
```

### Build from source

```sh
pnpm install
pnpm extension:package        # → packages/extensions/browsers/download/
pnpm landing:build            # → packages/landing/out/
pnpm --filter @hacker.news.companion/mobile tauri:android:build
pnpm --filter @hacker.news.companion/mobile tauri:ios:build
```

### What's inside

- **Extension**
  ([`packages/extensions/browsers`](https://github.com/hieudoanm/companion.hacker.news/tree/master/packages/extensions/browsers))
  — content script + MV2/MV3 manifests.
- **Landing site**
  ([`packages/landing`](https://github.com/hieudoanm/companion.hacker.news/tree/master/packages/landing))
  — `/`, `/downloads`, `/swagger`.
- **Tauri shell** —
  [`packages/apps/mobile/tauri`](https://github.com/hieudoanm/companion.hacker.news/tree/master/packages/apps/mobile/tauri)
  produces the mobile artifacts above.

### Documentation

- [README](https://github.com/hieudoanm/companion.hacker.news#readme)
- [Site & docs](https://hieudoanm.github.io/companion.hacker.news/)
- [Extension README](https://github.com/hieudoanm/companion.hacker.news/blob/master/packages/extensions/browsers/README.md)
- [Contributing](https://github.com/hieudoanm/companion.hacker.news/blob/master/CONTRIBUTING.md)

### Download links

[dl-ext-v3-zip]:
  https://github.com/hieudoanm/companion.hacker.news/releases/latest/download/extension-browser-hacker-news-v3.zip
[dl-ext-v3-crx]:
  https://github.com/hieudoanm/companion.hacker.news/releases/latest/download/extension-browser-hacker-news-v3.crx
[dl-ext-v3-xpi]:
  https://github.com/hieudoanm/companion.hacker.news/releases/latest/download/extension-browser-hacker-news-v3.xpi
[dl-ext-v2-zip]:
  https://github.com/hieudoanm/companion.hacker.news/releases/latest/download/extension-browser-hacker-news-v2.zip
[dl-ext-v2-xpi]:
  https://github.com/hieudoanm/companion.hacker.news/releases/latest/download/extension-browser-hacker-news-v2.xpi
[dl-mobile-android]:
  https://github.com/hieudoanm/companion.hacker.news/releases/latest/download/hacker-news-android.apk
[dl-mobile-ios]:
  https://github.com/hieudoanm/companion.hacker.news/releases/latest/download/hacker-news-ios.zip
