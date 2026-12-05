# 06 — API Specification

## Site routes

| Route          | Content                                             |
| -------------- | --------------------------------------------------- |
| `/`            | Home                                                |
| `/downloads`   | Extension install page                              |
| `/posts`       | Live HN story mirror (top/new/best)                 |
| `/swagger`     | OpenAPI UI for `openapi/companion.hacker.news.yaml` |
| `/sitemap.xml` | Generated sitemap                                   |

## Data source

`/posts` reads the public Hacker News API (Firebase
`hacker-news.firebaseio.com` / Algolia `hn.algolia.com`) — read-only,
unauthenticated.

## Extension surface

Content script only; no externally reachable API. Theme preference in
`chrome.storage.sync`.
