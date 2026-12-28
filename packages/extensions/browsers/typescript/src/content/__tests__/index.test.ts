import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  beautify,
  boot,
  groupIntoCards,
  injectStyles,
  mountCompanionWidget,
} from '@/content/index';
import type { FloatingWidgetController } from '@/features/floating-widget/widget';
import { THEME_KEY } from '@/features/theme/theme';

const WIDGET_HOST_ID = 'hn-companion-floating-widget';
const controllers: FloatingWidgetController[] = [];

const track = (
  controller: FloatingWidgetController
): FloatingWidgetController => {
  controllers.push(controller);
  return controller;
};

const shadow = (): ShadowRoot =>
  document.getElementById(WIDGET_HOST_ID)?.shadowRoot as ShadowRoot;

const nextTick = (): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, 0);
  });

beforeEach(() => {
  document.head.innerHTML = '';
  document.body.innerHTML = '';
  document.body.className = '';
  document.body.removeAttribute('data-hn-beautified');
  document.body.removeAttribute('data-theme');
  localStorage.clear();
});

afterEach(() => {
  while (controllers.length > 0) controllers.pop()?.unmount();
  document.getElementById(WIDGET_HOST_ID)?.remove();
});

describe('injectStyles', () => {
  it('injects the stylesheet once', () => {
    injectStyles();
    injectStyles();
    expect(document.querySelectorAll('#hn-beautify-styles')).toHaveLength(1);
    expect(
      document.getElementById('hn-beautify-styles')?.textContent
    ).toContain('#ff6600');
  });
});

describe('groupIntoCards', () => {
  it('groups nodes under each <b> heading', () => {
    document.body.innerHTML =
      '<b>Login</b><br><form><input type="text"></form><a href="forgot">Forgot</a>' +
      '<b>Create Account</b><form><input type="password"></form>';

    const cards = groupIntoCards(document.body);
    expect(cards).toHaveLength(2);
    expect(cards[0]!.querySelector('.hn-card-title')?.textContent).toBe(
      'Login'
    );
    expect(cards[0]!.querySelector('form')).not.toBeNull();
    expect(cards[0]!.querySelector('a')?.getAttribute('href')).toBe('forgot');
    expect(cards[1]!.querySelector('.hn-card-title')?.textContent).toBe(
      'Create Account'
    );
  });

  it('collects stray leading nodes into an untitled card', () => {
    document.body.innerHTML = '<p>hello</p><b>Reset</b><form></form>';
    const cards = groupIntoCards(document.body);
    expect(cards).toHaveLength(2);
    expect(cards[0]!.querySelector('.hn-card-title')).toBeNull();
    expect(cards[0]!.textContent).toContain('hello');
  });

  it('moves bare text nodes into the current card', () => {
    document.body.innerHTML = '<b>Login</b>bare text<form></form>';
    const cards = groupIntoCards(document.body);
    expect(cards).toHaveLength(1);
    expect(cards[0]!.textContent).toContain('bare text');
  });

  it('returns no cards for an empty body', () => {
    document.body.innerHTML = '';
    expect(groupIntoCards(document.body)).toHaveLength(0);
  });
});

describe('beautify', () => {
  it('rebuilds the body with topbar, cards and footnote', () => {
    document.body.innerHTML =
      '<b>Login</b><br><form method="post"><input type="submit" value="login"></form>' +
      '<a href="forgot">Forgot your password?</a>';

    expect(beautify()).toBe(true);
    expect(document.body.classList.contains('hn-beautify')).toBe(true);
    expect(document.querySelector('.hn-topbar .hn-logo')?.textContent).toBe(
      'Y'
    );
    expect(document.querySelector('.hn-theme-toggle')).toBeNull();
    expect(document.querySelectorAll('.hn-card')).toHaveLength(1);
    expect(document.querySelector('.hn-card-title')?.textContent).toBe('Login');
    expect(document.querySelector('.hn-footnote')?.textContent).toContain(
      'Hacker News Companion'
    );
    expect(document.querySelector('.hn-footnote a')?.getAttribute('href')).toBe(
      'https://news.ycombinator.com'
    );
    expect(document.getElementById('hn-beautify-styles')).not.toBeNull();
  });

  it('is idempotent', () => {
    document.body.innerHTML = '<b>Login</b><form></form>';
    expect(beautify()).toBe(true);
    expect(beautify()).toBe(false);
    expect(document.querySelectorAll('.hn-card')).toHaveLength(1);
  });

  it('returns false when the page was already beautified', () => {
    document.body.setAttribute('data-hn-beautified', '');
    expect(beautify()).toBe(false);
  });
});

describe('mountCompanionWidget', () => {
  it('mounts the floating widget with companion actions and theme status', () => {
    track(mountCompanionWidget());

    const host = document.getElementById(WIDGET_HOST_ID);
    expect(host).not.toBeNull();
    expect(host?.parentElement).toBe(document.body);
    expect(host?.style.position).toBe('fixed');

    const launcher = shadow().querySelector<HTMLButtonElement>('.launcher');
    const primary = shadow().querySelector<HTMLButtonElement>('.primary');
    const status = shadow().querySelector<HTMLElement>('.status');
    expect(launcher?.getAttribute('aria-label')).toBe(
      'Hacker News Companion actions'
    );
    expect(primary?.textContent).toContain('Cycle Theme');
    expect(primary?.querySelector('.icon')?.textContent).toBe('◐');
    expect(status?.textContent).toBe('Theme: Auto.');
  });

  it('cycles and persists the theme from the floating widget', async () => {
    track(mountCompanionWidget());
    const primary = shadow().querySelector<HTMLButtonElement>(
      'button[data-action="primary"]'
    )!;
    const status = shadow().querySelector<HTMLElement>('.status')!;

    primary.click();
    expect(localStorage.getItem(THEME_KEY)).toBe('light');
    expect(document.body.getAttribute('data-theme')).toBe('light');
    expect(status.textContent).toBe('Theme: Light.');
    expect(primary.querySelector('.icon')?.textContent).toBe('☀');

    await nextTick();
    primary.click();
    expect(localStorage.getItem(THEME_KEY)).toBe('dark');
    expect(document.body.getAttribute('data-theme')).toBe('dark');
    expect(status.textContent).toBe('Theme: Dark.');
    expect(primary.querySelector('.icon')?.textContent).toBe('☾');

    await nextTick();
    primary.click();
    expect(localStorage.getItem(THEME_KEY)).toBe('auto');
    expect(document.body.hasAttribute('data-theme')).toBe(false);
    expect(status.textContent).toBe('Theme: Auto.');
    expect(primary.querySelector('.icon')?.textContent).toBe('◐');
  });
});

describe('boot', () => {
  it('beautifies the page and mounts the widget on a target URL', () => {
    document.body.innerHTML = '<b>Login</b><form></form>';

    const controller = boot('https://news.ycombinator.com/login');
    expect(controller).not.toBeNull();
    track(controller!);

    expect(document.body.classList.contains('hn-beautify')).toBe(true);
    expect(document.getElementById(WIDGET_HOST_ID)).not.toBeNull();
    expect(document.body.getAttribute('data-theme')).toBeNull();
  });

  it('does nothing outside the target pages', () => {
    document.body.innerHTML = '<b>Login</b><form></form>';

    expect(boot('https://news.ycombinator.com/item?id=1')).toBeNull();
    expect(document.body.classList.contains('hn-beautify')).toBe(false);
    expect(document.getElementById(WIDGET_HOST_ID)).toBeNull();
  });
});
