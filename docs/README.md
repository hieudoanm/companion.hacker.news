# Hacker News Companion — Product Specification

Product strategy · Functional requirements · Architecture · Data model ·
Delivery roadmap

> This document is the product-strategy source. The normative implementation set
> is [`00`–`12`](#normative-documents). Where this document and the numbered
> documents disagree on implementation detail, the numbered documents govern.

## Normative documents

| #   | Document                                                 | Governs                                                   |
| --- | -------------------------------------------------------- | --------------------------------------------------------- |
| 00  | [`00-overview.md`](00-overview.md)                       | Product vision and scope                                  |
| 01  | [`01-requirements.md`](01-requirements.md)               | Functional/non-functional requirements                    |
| 02  | [`02-features.md`](02-features.md)                       | User-visible behaviour                                    |
| 03  | [`03-user-stories.md`](03-user-stories.md)               | User goals and acceptance scenarios                       |
| 04  | [`04-architecture.md`](04-architecture.md)               | Package boundaries, content-script design, site structure |
| 05  | [`05-data-model.md`](05-data-model.md)                   | Content model: HN items, swagger spec, storage keys       |
| 06  | [`06-api-specification.md`](06-api-specification.md)     | Extension surface, site routes, mobile routes             |
| 07  | [`07-ui-ux-design.md`](07-ui-ux-design.md)               | Extension theme, landing site UX, mobile apps             |
| 08  | [`08-tech-stack.md`](08-tech-stack.md)                   | Allowed technologies and dependency policy                |
| 09  | [`09-testing-strategy.md`](09-testing-strategy.md)       | Test layers, fixtures, acceptance criteria                |
| 10  | [`10-implementation-plan.md`](10-implementation-plan.md) | Phased delivery plan                                      |
| 11  | [`11-deployment.md`](11-deployment.md)                   | CI, releases, GitHub Pages, mobile artifacts              |
| 12  | [`12-operations.md`](12-operations.md)                   | Operations: monitoring, security, rollback                |

---

## 1. Product vision

Tools for Hacker News: a browser extension that prettifies the login and
password-reset pages, a static site with downloads, documentation, and
`/swagger` API docs — plus self-contained Tauri mobile apps for reading live
public HN feeds.

## 2. Target users

| Persona     | Primary need                | Desired outcome                     |
| ----------- | --------------------------- | ----------------------------------- |
| HN user     | Nicer login/reset pages     | Orange-on-paper themed pages        |
| Reader      | Browse top/new/best stories | Live story lists in the mobile apps |
| Mobile user | HN tools on phone           | Installable Tauri apps              |

## 3. Scope and priorities

- **P0** — Hacker News Companion extension (MV2+MV3), landing site with
  `/downloads`, `/docs`, `/swagger`.
- **P1** — Tauri mobile apps (Android APK, iOS xcarchive) via CI.

## 4. Functional requirements

See [`01-requirements.md`](01-requirements.md).

## 5. User journeys

### Journey A — Prettier sign-in

1. Visit `news.ycombinator.com/login` (or `/forgot`, `/forget`) with the
   extension → restyled card + floating theme control.

### Journey B — Browse posts

1. Open the mobile app → choose a feed → live HN stories load from the public
   Firebase API.

## 6. Application surface

| Surface                        | Purpose                                                                   |
| ------------------------------ | ------------------------------------------------------------------------- |
| `packages/extensions/browsers` | Extension workspace: `typescript/` WebExtension + `swift/` Safari wrapper |
| `packages/landing`             | Next.js static marketing/docs site                                        |
| `packages/apps/cross/tauri`    | Self-contained HN reader + Tauri shell                                    |
| `scripts/`                     | install.sh / install-local.sh                                             |
| `assets/`                      | Branding (`svg-to-png.sh`)                                                |

## 7. Technical architecture

See [`04-architecture.md`](04-architecture.md).

## 8. Current implementation status

Extension ships MV2+MV3; landing live with `/downloads`, `/docs`, `/swagger`; CI
publishes extension artifacts and mobile builds to the rolling `latest` release.

## 9. Non-functional requirements

See [`01-requirements.md`](01-requirements.md).

## 10. Design and UX

See [`07-ui-ux-design.md`](07-ui-ux-design.md).

## 11. Testing strategy

See [`09-testing-strategy.md`](09-testing-strategy.md).

## 12. Deployment

See [`11-deployment.md`](11-deployment.md) and
[`12-operations.md`](12-operations.md).

## 13. Contributing

See [`CONTRIBUTING.md`](../CONTRIBUTING.md) and [`AGENTS.md`](../AGENTS.md).

## 14. License

See [LICENSE](../LICENSE) (MIT).
