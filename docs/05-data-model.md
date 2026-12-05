# 05 — Data Model

- **Posts mirror** — HN story items (id, title, url, score, descendants,
  time, type) fetched from the public HN API and rendered on `/posts`.
- **OpenAPI spec** — `packages/landing/public/openapi/companion.hacker.news.yaml`
  describes the site's posts API surface for `/swagger`.
- **Extension state** — theme preference in `chrome.storage` (light/dark/
  auto); no other persisted state.
- **Release artifacts** — `download/` holds zip/xpi/crx per manifest
  version; names are the install-script contract.
