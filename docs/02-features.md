# 02 — Features

## Extension (Hacker News Companion)

| Feature         | Description                                   |
| --------------- | --------------------------------------------- |
| Page restyle    | login/forgot/forget → card layout, HN theme   |
| Floating widget | quick actions + light/dark/auto theme control |
| Zero network    | Presentational content script only            |
| MV2 + MV3       | One codebase → typescript/dist/v2 + dist/v3   |

## Landing site

| Feature      | Route               | Description                                   |
| ------------ | ------------------- | --------------------------------------------- |
| Home         | `/`                 | Overview, login demo, downloads CTA           |
| Downloads    | `/downloads`        | Browser artifacts + mobile app downloads      |
| Docs         | `/docs`             | Installation, usage, architecture, privacy    |
| Swagger      | `/swagger`          | OpenAPI docs for the official HN Firebase API |
| Search index | `/api/search-index` | Static JSON index used by docs search         |

## Mobile apps

| Feature      | Route     | Description                                |
| ------------ | --------- | ------------------------------------------ |
| Feed picker  | `/`       | Choose top/new/best/ask/show/job           |
| Story lists  | `/[type]` | Live HN stories fetched client-side        |
| Native shell | Tauri 2   | Android APK + iOS xcarchive produced by CI |
