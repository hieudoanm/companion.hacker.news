---
title: Troubleshooting
order: 12
---

# Troubleshooting

## The login page still looks default

- **Wrong URL** — the extension only matches `/login`, `/forgot`, and `/forget`
  on `news.ycombinator.com`. Other HN pages are intentionally untouched.
- **Page needs a reload** — content scripts inject at page load; refresh
  after installing or updating.
- **Extension disabled** — check `chrome://extensions` /
  `about:addons` that it's enabled.
- **Browser mismatch** — load the build for your browser
  (`typescript/dist/v3` for MV3, `typescript/dist/v2` for legacy).

## Styles look broken or half-applied

The extension rebuilds the page DOM and injects its own stylesheet —
there's no remote CSS, so a half-styled page usually means:

- another extension or user stylesheet is overriding it — try a private
  window with other extensions off,
- Hacker News changed their markup — the injector targets their login
  form structure; check for an extension update.

## Posts feed is empty or fails to load

The Posts feed in the mobile app fetches client-side from the public HN Firebase API
(`hacker-news.firebaseio.com`). Empty lists usually mean:

- no network access to firebaseio.com (corporate firewall, DNS filter),
- an ad-blocker rule blocking `firebaseio.com` — allow it and reload,
- the HN API is rate-limiting — wait a moment and refresh.

## Firefox temporary add-on disappeared

`about:debugging` temporary add-ons are removed on browser restart — that's
browser policy, not a bug. Install the `.xpi` for a permanent MV3 add-on.

## Mobile app won't install

- **Android** — the APK is a debug-signed build for sideloading; allow
  "install from unknown sources" for your browser/files app first.
- **iOS** — the `.zip` is an unsigned build meant for sideloading via
  AltStore/Sideloadly or a developer account; it can't be installed from
  the App Store.

## Still stuck?

Open `chrome://extensions` → the extension → **service worker** / page
console on news.ycombinator.com for script errors. The extension has no
background worker — everything runs in the content script on the matched
pages.
