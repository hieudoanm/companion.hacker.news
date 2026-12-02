// Hacker News palette: #ff6600 orange, #f6f6ef paper, #000 ink.
export const HN_CSS = `
.hn-beautify {
  --hn-orange: #ff6600;
  --hn-orange-dark: #e05e00;
  --hn-bg: #f6f6ef;
  --hn-card: #fffef9;
  --hn-ink: #1c1c1c;
  --hn-muted: #6b6b6b;
  --hn-line: #e3e0d4;
  --hn-link: #1b4fa0;
  --hn-danger: #b3261e;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif;
  color: var(--hn-ink);
  background: var(--hn-bg);
  margin: 0;
  padding: 0 16px 48px;
  -webkit-font-smoothing: antialiased;
}
.hn-beautify .hn-topbar {
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 440px;
  margin: 0 auto;
  padding: 28px 0 8px;
}
.hn-beautify .hn-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: var(--hn-orange);
  color: #fff;
  font-weight: 800;
  font-size: 20px;
  line-height: 1;
  box-shadow: 0 2px 8px rgba(255, 102, 0, 0.35);
}
.hn-beautify .hn-topbar-title {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.hn-beautify .hn-topbar-sub {
  margin-left: auto;
  font-size: 12px;
  color: var(--hn-muted);
}
.hn-beautify .hn-shell {
  max-width: 440px;
  margin: 0 auto;
}
.hn-beautify .hn-card {
  background: var(--hn-card);
  border: 1px solid var(--hn-line);
  border-radius: 12px;
  padding: 24px 24px 20px;
  margin: 20px 0;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 24px rgba(0, 0, 0, 0.05);
}
.hn-beautify .hn-card-title {
  margin: 0 0 18px;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--hn-ink);
}
.hn-beautify .hn-card-title::before {
  content: "";
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 8px;
  border-radius: 3px;
  background: var(--hn-orange);
  transform: translateY(-1px);
}
.hn-beautify .hn-card br {
  display: none;
}
.hn-beautify form table {
  border-collapse: collapse;
  width: 100%;
}
.hn-beautify form td {
  padding: 6px 8px 6px 0;
  font-size: 14px;
  vertical-align: middle;
}
.hn-beautify form td:first-child {
  width: 88px;
  color: var(--hn-muted);
  white-space: nowrap;
}
.hn-beautify input[type="text"],
.hn-beautify input[type="password"],
.hn-beautify input[type="email"] {
  width: 100%;
  box-sizing: border-box;
  padding: 10px 12px;
  font-size: 14px;
  font-family: inherit;
  color: var(--hn-ink);
  background: #fff;
  border: 1px solid var(--hn-line);
  border-radius: 8px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.hn-beautify input[type="text"]:focus,
.hn-beautify input[type="password"]:focus,
.hn-beautify input[type="email"]:focus {
  border-color: var(--hn-orange);
  box-shadow: 0 0 0 3px rgba(255, 102, 0, 0.18);
}
.hn-beautify input[type="submit"] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 14px;
  padding: 11px 22px;
  font-size: 14px;
  font-weight: 700;
  font-family: inherit;
  color: #fff;
  background: var(--hn-orange);
  border: none;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(255, 102, 0, 0.35);
  transition: background 0.15s ease, transform 0.15s ease;
}
.hn-beautify input[type="submit"]:hover {
  background: var(--hn-orange-dark);
}
.hn-beautify input[type="submit"]:active {
  transform: translateY(1px);
}
.hn-beautify .hn-card > a,
.hn-beautify .hn-card a {
  color: var(--hn-link);
  text-decoration: none;
}
.hn-beautify .hn-card > a:hover,
.hn-beautify .hn-card a:hover {
  text-decoration: underline;
}
.hn-beautify .hn-card-foot {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--hn-line);
  font-size: 13px;
  color: var(--hn-muted);
}
.hn-beautify .hn-footnote {
  max-width: 440px;
  margin: 28px auto 0;
  text-align: center;
  font-size: 12px;
  color: var(--hn-muted);
}
.hn-beautify .hn-footnote a {
  color: var(--hn-muted);
}
@media (prefers-color-scheme: dark) {
  .hn-beautify:not([data-theme='light']) {
    --hn-bg: #16181d;
    --hn-card: #1e2128;
    --hn-ink: #ececec;
    --hn-muted: #9aa0a6;
    --hn-line: #33363d;
    --hn-link: #8ab4f8;
  }
  .hn-beautify:not([data-theme='light']) input[type="text"],
  .hn-beautify:not([data-theme='light']) input[type="password"],
  .hn-beautify:not([data-theme='light']) input[type="email"] {
    background: #14161a;
    color: var(--hn-ink);
  }
}
.hn-beautify[data-theme='dark'] {
  --hn-bg: #16181d;
  --hn-card: #1e2128;
  --hn-ink: #ececec;
  --hn-muted: #9aa0a6;
  --hn-line: #33363d;
  --hn-link: #8ab4f8;
}
.hn-beautify[data-theme='dark'] input[type="text"],
.hn-beautify[data-theme='dark'] input[type="password"],
.hn-beautify[data-theme='dark'] input[type="email"] {
  background: #14161a;
  color: var(--hn-ink);
}
.hn-beautify .hn-theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin-left: 8px;
  padding: 0;
  border: 1px solid var(--hn-line);
  border-radius: 8px;
  background: var(--hn-card);
  color: var(--hn-muted);
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
  transition: color 0.15s ease, border-color 0.15s ease;
}
.hn-beautify .hn-theme-toggle:hover {
  color: var(--hn-ink);
  border-color: var(--hn-orange);
}
`;
