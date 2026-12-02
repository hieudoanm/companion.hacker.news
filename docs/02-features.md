# 02 — Features

## Extension (Sign-in Beautifier)

| Feature      | Description                                 |
| ------------ | ------------------------------------------- |
| Page restyle | login/forgot/forget → card layout, HN theme |
| Theme toggle | light / dark / auto                         |
| Zero network | Presentational content script only          |
| MV2 + MV3    | One codebase → dist/v2 + dist/v3            |

## Landing site

| Feature   | Route        | Description                         |
| --------- | ------------ | ----------------------------------- |
| Home      | `/`          | Overview + downloads CTA            |
| Downloads | `/downloads` | Browser artifacts + install scripts |
| Posts     | `/posts`     | Live top/new/best HN story mirror   |
| Swagger   | `/swagger`   | OpenAPI docs for the posts API      |
| Mobile    | Tauri shell  | Android APK + iOS xcarchive via CI  |
