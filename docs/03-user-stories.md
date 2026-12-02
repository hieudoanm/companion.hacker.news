# 03 — User Stories

- **As an HN user**, I want the login page to look like HN's brand so the
  auth flow feels polished. _Acceptance:_ login/forgot pages render the
  card layout with theme toggle; no console errors.
- **As a visitor**, I want `/posts` to show current top stories so I can
  browse HN without leaving the site. _Acceptance:_ stories load from the
  public API.
- **As a mobile user**, I want the site as an installable app. _Acceptance:_
  CI publishes APK/xcarchive artifacts.
- **As a new user**, I want `install.sh` to fetch the right build.
  _Acceptance:_ `--chrome|--firefox|--legacy|--all` resolve artifacts.
