# Hacker News landing site

Scope: `packages/landing/**`. Follow the repository-level `AGENTS.md` first.

## Structure

- This is a Next.js 16 App Router site exported as static files (`output:
'export'`). Keep every route compatible with static export: no API routes,
  middleware, or request-dependent rendering.
- The Tauri 2 shell for Android/iOS lives in `packages/apps/mobile/tauri`
  (`@hackernews/mobile`); it builds this package's `out/` via
  `TAURI_BUILD=1 pnpm --filter @hackernews/landing build`, which disables the
  GitHub Pages `basePath` for native builds.
- Route modules belong in `src/app/`; reusable sections in `src/components/`;
  data transforms and site constants in `src/lib/`. Keep fetching and parsing
  out of React components where practical.
- `src/lib/site.ts` holds the site name, repository URL, and deployment URL.
  Keep `NEXT_PUBLIC_SITE_URL` support intact and avoid hard-coded production
  origins in components or metadata.
- `src/lib/posts.ts` is the Hacker News Firebase API client
  (`https://hacker-news.firebaseio.com/v0`). `/posts` fetches client-side in
  `PostsClient` so the static export never depends on the API at build time.
- `src/lib/downloads.ts` maps release artifact names to GitHub Releases URLs.
  Extension artifact names must stay in sync with the Makefile in
  `packages/extensions/browsers` (`extension-browser-hacker-news-v2|v3.*`);
  mobile artifacts (`hacker-news-android.apk`, `hacker-news-ios.zip`) are produced
  by the `mobile-tauri` CI job from `packages/apps/mobile/tauri`.
- Prefer Server Components. Add `'use client'` only where needed (Navbar,
  MobileDrawer, DownloadMenu, PostsClient); isolate client interactivity in the
  smallest component possible.
- Keep production source files at or below 200 lines where practical. Split
  sections, data transforms, or shared controls instead of page-sized
  components.

## Conventions

- `public/` holds deployment-ready assets (favicon, manifest, sitemap,
  robots, llms.txt, humans.txt). Keep them consistent when changing branding
  or routes. Do not reference `src/assets/` in route metadata.
- Use `next/image` and `next/link`, meaningful alt text, keyboard-operable
  navigation, semantic headings, and visible focus states. Preserve the mobile
  drawer's accessible labels and Escape handling.
- Treat API responses and route params as untrusted input: validate/narrow
  external values and use `unknown`, never `any`.
- Maintain the dark design system in `globals.css` (HN `#ff6600` accent on
  `#0b1018`). Respect reduced-motion behaviour for new motion.

## Validation

Run scoped checks from the repository root:

```bash
pnpm --filter @hackernews/landing typecheck
pnpm --filter @hackernews/landing lint
pnpm --filter @hackernews/landing test
pnpm --filter @hackernews/landing build
```

Keep test coverage at or above 80% for new and changed code. Set
`NEXT_PUBLIC_SITE_URL` when validating production metadata or Open Graph URLs.
Inspect the static `out/` result after routing or asset changes. Do not commit
`.next/`, `out/`, coverage output, or TypeScript build-info files.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
