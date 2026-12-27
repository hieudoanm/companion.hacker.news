# Security policy

## Supported versions

The `master` branch and the rolling `latest` GitHub Release are supported. Security fixes are applied to the default branch first.

## Reporting a vulnerability

Do not disclose security vulnerabilities in public GitHub issues.

Please report privately through GitHub's private security advisory workflow for
this repository when available, or contact the maintainer through the channels
listed on <https://github.com/hieudoanm>.

Include reproduction steps, affected versions or commits, platform details, and
any relevant logs with secrets and personal data removed.

## Security posture

- the mobile shell renders the public Hacker News API and user-provided pages;
  untrusted HTML must always be escaped or rendered inert;
- no accounts, analytics or telemetry;
- story content and comments are third-party untrusted input — treat all of it
  as hostile markup.

## Sensitive areas

Extra review is required for changes involving:

- rendering of story/comment HTML and external links;
- WebView configuration (navigation restrictions, JavaScript bridges);
- the Tauri shell's allowlist and IPC surface;
- offline cache contents.
