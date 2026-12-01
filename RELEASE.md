## Hacker News tools — latest build

Browser extension and landing site for [Hacker News](https://news.ycombinator.com),
built from `master`.

### Browser extension

The extension prettifies the Hacker News login (`/login`) and password-reset
(`/forgot`) pages with the official orange-on-paper theme. It is a pure
presentational content script: no network requests, no remote code.

| Package                    | Manifest | Asset                                                    |
| -------------------------- | -------- | -------------------------------------------------------- |
| Chrome/Edge, Firefox ≥ 109 | V3       | `extension-browser-hacker-news-v3.zip` / `.xpi` / `.crx` |
| Older browsers             | V2       | `extension-browser-hacker-news-v2.zip` / `.xpi`          |

Install unpacked from `dist/v3` after running
`pnpm --filter @hackernews/browser build`, or use the packaged assets above.

### Mobile app

The landing site is also wrapped in a Tauri shell for iOS and Android.

| Platform | Asset                                         |
| -------- | --------------------------------------------- |
| Android  | `hacker-news-android.apk` (debug, sideload)   |
| iOS      | `hacker-news-ios.zip` (unsigned `.xcarchive`) |

### Landing site

Static export of `packages/landing` (`/`, `/downloads`, `/posts`) is deployed
to GitHub Pages at <https://hieudoanm.github.io/hacker.news/>.

### Documentation

- [README](https://github.com/hieudoanm/hacker.news#readme)
- [Site & docs](https://hieudoanm.github.io/hacker.news/)
- [Extension README](https://github.com/hieudoanm/hacker.news/blob/master/packages/extensions/browsers/README.md)
