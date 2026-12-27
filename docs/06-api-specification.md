# 06 — API Specification

## Landing site routes

| Route               | Content                                             |
| ------------------- | --------------------------------------------------- |
| `/`                 | Home                                                |
| `/downloads`        | Browser extension and mobile app downloads          |
| `/docs`             | Product documentation                               |
| `/swagger`          | OpenAPI UI for `openapi/companion.hacker.news.yaml` |
| `/api/search-index` | Static JSON search index for docs                   |
| `/sitemap.xml`      | Static sitemap                                      |

## Mobile routes

| Route     | Content                                   |
| --------- | ----------------------------------------- |
| `/`       | Story-feed picker                         |
| `/[type]` | Live top/new/best/ask/show/job story list |

## Data source

The mobile reader uses the public Hacker News Firebase API
(`hacker-news.firebaseio.com/v0`) — read-only and unauthenticated. Fetching
happens client-side in the app WebView.

## Extension surface

Content script only; no externally reachable API. Theme preference is kept in
page-local `localStorage` on news.ycombinator.com.
