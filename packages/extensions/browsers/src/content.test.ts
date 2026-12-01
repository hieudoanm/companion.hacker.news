import { describe, expect, it, beforeEach } from 'vitest';
import { isTargetUrl, TARGET_PATHS, HN_HOST } from './pages';
import { beautify, groupIntoCards, injectStyles } from './content';

describe('isTargetUrl', () => {
  it('matches the login page', () => {
    expect(isTargetUrl('https://news.ycombinator.com/login')).toBe(true);
  });

  it('matches the forgot password page', () => {
    expect(isTargetUrl('https://news.ycombinator.com/forgot')).toBe(true);
    expect(isTargetUrl('https://news.ycombinator.com/forget')).toBe(true);
  });

  it('matches with trailing slash and query string', () => {
    expect(isTargetUrl('https://news.ycombinator.com/login/?go=submit')).toBe(
      true
    );
    expect(isTargetUrl('https://news.ycombinator.com/login?goto=jobs')).toBe(
      true
    );
  });

  it('rejects other HN pages', () => {
    expect(isTargetUrl('https://news.ycombinator.com/')).toBe(false);
    expect(isTargetUrl('https://news.ycombinator.com/item?id=1')).toBe(false);
    expect(isTargetUrl('https://news.ycombinator.com/loginx')).toBe(false);
  });

  it('rejects other hosts', () => {
    expect(isTargetUrl('https://example.com/login')).toBe(false);
    expect(isTargetUrl('http://news.ycombinator.com/login')).toBe(false);
    expect(isTargetUrl('not a url')).toBe(false);
  });

  it('exposes the expected host and paths', () => {
    expect(HN_HOST).toBe('news.ycombinator.com');
    expect(TARGET_PATHS).toContain('/login');
    expect(TARGET_PATHS).toContain('/forgot');
  });
});

describe('injectStyles', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
  });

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

  it('returns no cards for an empty body', () => {
    document.body.innerHTML = '';
    expect(groupIntoCards(document.body)).toHaveLength(0);
  });
});

describe('beautify', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
    document.body.innerHTML = '';
    document.body.className = '';
    document.body.removeAttribute('data-hn-beautified');
  });

  it('rebuilds the body with topbar, cards and footnote', () => {
    document.body.innerHTML =
      '<b>Login</b><br><form method="post"><input type="submit" value="login"></form>' +
      '<a href="forgot">Forgot your password?</a>';

    expect(beautify()).toBe(true);
    expect(document.body.classList.contains('hn-beautify')).toBe(true);
    expect(document.querySelector('.hn-topbar .hn-logo')?.textContent).toBe(
      'Y'
    );
    expect(document.querySelectorAll('.hn-card')).toHaveLength(1);
    expect(document.querySelector('.hn-card-title')?.textContent).toBe('Login');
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

  it('returns false without a body', () => {
    // jsdom always has a body; simulate the guard via the attribute instead.
    document.body.setAttribute('data-hn-beautified', '');
    expect(beautify()).toBe(false);
  });

  it('includes a theme toggle button in the topbar', () => {
    localStorage.clear();
    document.body.innerHTML = '<b>Login</b><form></form>';
    expect(beautify()).toBe(true);
    const toggle = document.querySelector('.hn-theme-toggle');
    expect(toggle).not.toBeNull();
    expect(toggle?.getAttribute('aria-label')).toBe('Toggle color theme');
  });

  it('cycles theme on toggle click and persists to localStorage', () => {
    localStorage.clear();
    document.body.innerHTML = '<b>Login</b><form></form>';
    expect(beautify()).toBe(true);
    const toggle = document.querySelector(
      '.hn-theme-toggle'
    ) as HTMLButtonElement;
    // auto → light
    toggle.click();
    expect(localStorage.getItem('hn-beautify-theme')).toBe('light');
    expect(document.body.getAttribute('data-theme')).toBe('light');
    expect(toggle.textContent).toBe('☀');
    // light → dark
    toggle.click();
    expect(localStorage.getItem('hn-beautify-theme')).toBe('dark');
    expect(document.body.getAttribute('data-theme')).toBe('dark');
    expect(toggle.textContent).toBe('☾');
    // dark → auto
    toggle.click();
    expect(localStorage.getItem('hn-beautify-theme')).toBe('auto');
    expect(document.body.getAttribute('data-theme')).toBeNull();
    expect(toggle.textContent).toBe('◐');
  });
});
