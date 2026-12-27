# 03 — User Stories

- **As an HN user**, I want the login page to look like HN's brand so the auth
  flow feels polished. _Acceptance:_ login/forgot/forget pages render the card
  layout with floating theme control; no console errors.
- **As a mobile reader**, I want the app to show current HN stories so I can
  browse without a backend account. _Acceptance:_ `/[type]` lists load public
  stories client-side from the HN Firebase API.
- **As a mobile user**, I want the reader as an installable app. _Acceptance:_
  CI publishes APK/xcarchive artifacts.
- **As a new user**, I want `install.sh` to fetch the right extension build.
  _Acceptance:_ `--chrome|--firefox|--legacy|--all` resolve artifacts.
