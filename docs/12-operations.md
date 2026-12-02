# 12 — Operations

See [`operations.md`](operations.md) for the runbook.

- **HN DOM drift:** the auth pages are stable but minimal — if HN changes
  markup, the content script's selectors/theme injection need updating;
  keep the script defensive (no-ops rather than breakage).
- **API changes:** `/posts` depends on the public HN APIs — Algolia is
  the resilient path; keep Firebase as fallback if used.
- **Artifact naming:** `download/` filenames are the install-script
  contract — keep Makefile, `lib/downloads.ts`, and `install.sh` in sync.
- **Mobile builds:** APK is debug-signed; iOS archive is unsigned —
  sideloading only, not store-ready.
- **Rollback:** Pages redeploys from `master`; extension users pin
  releases.
