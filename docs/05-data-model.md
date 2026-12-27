# 05 — Data Model

- **Mobile story reader** — HN story items (id, title, url, score, descendants,
  time, type) fetched client-side from the public HN Firebase API and rendered
  on `/[type]`.
- **OpenAPI spec** —
  `packages/landing/public/openapi/companion.hacker.news.yaml` describes the
  official Hacker News Firebase API rendered at `/swagger`.
- **Extension state** — theme preference in page-local `localStorage`
  (light/dark/auto); no other persisted extension state.
- **Release artifacts** — browser `download/` holds zip/xpi/crx per manifest
  version; mobile CI produces APK/xcarchive archives. Names are the release and
  install-script contract.
