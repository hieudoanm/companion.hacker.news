import { isTargetUrl } from './pages';
import { HN_CSS } from './styles';
import { mountFloatingWidget } from '@/features/floating-widget/widget';
import type { FloatingWidgetController } from '@/features/floating-widget/widget';
import {
  applyTheme,
  cycleTheme,
  readTheme,
  THEME_ICONS,
  themeName,
} from '@/features/theme/theme';

const STYLE_ID = 'hn-beautify-styles';
const ROOT_CLASS = 'hn-beautify';
const DONE_ATTR = 'data-hn-beautified';
const WIDGET_HOST_ID = 'hn-companion-floating-widget';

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
  bar.append(logo, title, sub);
  return bar;
};

const buildFootnote = (): HTMLElement => {
  const foot = document.createElement('p');
  foot.className = 'hn-footnote';
  foot.textContent = 'Prettified by the Hacker News Companion extension · ';
  const link = document.createElement('a');
  link.href = 'https://news.ycombinator.com';
  link.textContent = 'news.ycombinator.com';
  foot.appendChild(link);
  return foot;
};

export const mountCompanionWidget = (): FloatingWidgetController => {
  let controller: FloatingWidgetController | null = null;
  controller = mountFloatingWidget(
    {
      hostId: WIDGET_HOST_ID,
      ariaPrefix: 'Hacker News Companion',
      toggles: [],
      primaryAction: {
        label: 'Cycle Theme',
        icon: THEME_ICONS[readTheme()],
      },
    },
    {
      primary: () => {
        const next = cycleTheme();
        controller?.updatePrimaryAction({
          label: 'Cycle Theme',
          icon: THEME_ICONS[next],
        });
        controller?.setStatus(`Theme: ${themeName(next)}.`);
      },
    }
  );
  controller.setStatus(`Theme: ${themeName(readTheme())}.`);
  return controller;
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

export const boot = (
  url: string = location.href
): FloatingWidgetController | null => {
  if (!isTargetUrl(url)) return null;
  applyTheme(readTheme());
  beautify();
  return mountCompanionWidget();
};

void boot();
