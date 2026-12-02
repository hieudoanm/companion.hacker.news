# 09 — Testing Strategy

- **Extension** — Vitest unit tests for content-script logic (selectors,
  theme application); `make build` verifies both manifests assemble.
- **Landing** — Vitest for lib/routes (`/downloads`, `/posts`,
  `/swagger` page tests exist under `__tests__/`).
- **E2E/manual** — load `dist/v3` unpacked on the three auth routes;
  verify theme toggle and no host-page breakage.
- **Acceptance:** `pnpm typecheck && pnpm lint && pnpm test && pnpm build`
  at root; extension `make build && make package`.
