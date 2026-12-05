---
title: Using the extension
order: 10
---

# Using the extension

## What it styles

The extension targets exactly two Hacker News pages:

| Page           | URL                           | Result                                                |
| -------------- | ----------------------------- | ----------------------------------------------------- |
| Login          | `news.ycombinator.com/login`  | Centered card with the Login and Create Account forms |
| Password reset | `news.ycombinator.com/forgot` | Centered card with the Reset your password form       |

Both get the official Hacker News palette — `#ff6600` orange accents on the
`#f6f6ef` paper background — plus styled inputs, a small brand bar, a
footnote, and a subtle dark-mode variant.

## What it doesn't touch

Everything else on news.ycombinator.com is left alone: the front page,
threads, `/newest`, `/ask`, jobs — the extension's content script matches
only the login and forgot paths.

## Enable / disable

There is no popup toggle — the extension is a pure stylesheet injection.
To disable it, remove or disable it at `chrome://extensions` /
`about:addons`. It makes **no network requests** and runs **no remote
code** — the stylesheet is bundled inside the extension.
