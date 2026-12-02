import { isTargetUrl } from './pages';
import { HN_CSS } from './styles';

const STYLE_ID = 'hn-beautify-styles';
const ROOT_CLASS = 'hn-beautify';
const DONE_ATTR = 'data-hn-beautified';
const THEME_KEY = 'hn-beautify-theme';

type Theme = 'auto' | 'light' | 'dark';

const THEMES: Theme[] = ['auto', 'light', 'dark'];

const THEME_ICONS: Record<Theme, string> = {
  auto: '◐',
  light: '☀',
  dark: '☾',
};

const readTheme = (): Theme => {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark' || stored === 'auto')
      return stored;
  } catch {
    // localStorage unavailable
  }
  return 'auto';
};

const applyTheme = (theme: Theme): void => {
  if (theme === 'auto') {
    document.body.removeAttribute('data-theme');
  } else {
    document.body.setAttribute('data-theme', theme);
  }
};

const cycleTheme = (): Theme => {
  const current = readTheme();
  const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length]!;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // localStorage unavailable
  }
  applyTheme(next);
  return next;
};

export const injectStyles = (): void => {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = HN_CSS;
  document.head.appendChild(style);
};

const isElement = (node: Node): node is Element =>
  node.nodeType === Node.ELEMENT_NODE;

const cardTitle = (b: Element): string => b.textContent?.trim() ?? '';

/**
 * Group the bare HN markup (`<b>Title</b>` followed by a form and links) into
 * cards: each `<b>` starts a new card that collects the nodes up to the next
 * `<b>`. Stray leading nodes land in an untitled card.
 */
export const groupIntoCards = (body: HTMLElement): HTMLElement[] => {
  const cards: HTMLElement[] = [];
  let current: HTMLElement | null = null;

  for (const node of Array.from(body.childNodes)) {
    if (isElement(node) && node.tagName === 'B') {
      current = document.createElement('section');
      current.className = 'hn-card';
      const title = document.createElement('h2');
      title.className = 'hn-card-title';
      title.textContent = cardTitle(node);
      current.appendChild(title);
      cards.push(current);
      continue;
    }
    if (!current) {
      current = document.createElement('section');
      current.className = 'hn-card';
      cards.push(current);
    }
    current.appendChild(node);
  }
  return cards;
};

const buildTopbar = (): HTMLElement => {
  const bar = document.createElement('div');
  bar.className = 'hn-topbar';
  const logo = document.createElement('span');
  logo.className = 'hn-logo';
  logo.textContent = 'Y';
  const title = document.createElement('span');
  title.className = 'hn-topbar-title';
  title.textContent = 'Hacker News';
  const sub = document.createElement('span');
  sub.className = 'hn-topbar-sub';
  sub.textContent = 'sign in';
  const toggle = document.createElement('button');
  toggle.className = 'hn-theme-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-label', 'Toggle color theme');
  toggle.textContent = THEME_ICONS[readTheme()];
  toggle.addEventListener('click', () => {
    const next = cycleTheme();
    toggle.textContent = THEME_ICONS[next];
  });
  bar.append(logo, title, sub, toggle);
  return bar;
};

const buildFootnote = (): HTMLElement => {
  const foot = document.createElement('p');
  foot.className = 'hn-footnote';
  foot.textContent =
    'Prettified by the Hacker News Sign-in Beautifier extension · ';
  const link = document.createElement('a');
  link.href = 'https://news.ycombinator.com';
  link.textContent = 'news.ycombinator.com';
  foot.appendChild(link);
  return foot;
};

/** Rebuild the page body into a centered, card-based layout. */
export const beautify = (): boolean => {
  const body = document.body;
  if (!body || body.hasAttribute(DONE_ATTR)) return false;

  injectStyles();
  body.classList.add(ROOT_CLASS);

  const shell = document.createElement('main');
  shell.className = 'hn-shell';
  for (const card of groupIntoCards(body)) shell.appendChild(card);

  const topbar = buildTopbar();
  const footnote = buildFootnote();
  body.replaceChildren(topbar, shell, footnote);
  body.setAttribute(DONE_ATTR, '');
  return true;
};

export const boot = (): void => {
  if (!isTargetUrl(location.href)) return;
  applyTheme(readTheme());
  beautify();
};

boot();
