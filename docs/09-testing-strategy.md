# 09 — Testing Strategy

- **Extension** — Vitest unit tests for content-script logic, target-page
  detection, theme state, and the floating widget; `make build` verifies both
  manifests assemble.
- **Landing** — Vitest for lib/routes/components (`/downloads`, `/docs`,
  `/swagger` page tests exist under `__tests__/`).
- **Mobile** — Vitest for story API transforms, feed routes, and client
  components.
- **E2E/manual** — load `typescript/dist/v3` unpacked on the three auth routes;
  verify the floating widget, theme control, and no host-page breakage.
- **Acceptance:** `pnpm typecheck && pnpm lint && pnpm test && pnpm build` at
  root; extension `make build && make package`.
