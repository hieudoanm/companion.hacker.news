import { beforeEach, describe, expect, it } from 'vitest';
import {
  applyTheme,
  cycleTheme,
  readTheme,
  THEME_ICONS,
  THEME_KEY,
  themeName,
} from '@/features/theme/theme';

beforeEach(() => {
  localStorage.clear();
  document.body.removeAttribute('data-theme');
});

describe('readTheme', () => {
  it('defaults to auto when nothing is stored', () => {
    expect(readTheme()).toBe('auto');
  });

  it('reads each valid stored theme', () => {
    for (const theme of ['auto', 'light', 'dark'] as const) {
      localStorage.setItem(THEME_KEY, theme);
      expect(readTheme()).toBe(theme);
    }
  });

  it('ignores invalid stored values', () => {
    localStorage.setItem(THEME_KEY, 'blue');
    expect(readTheme()).toBe('auto');
  });

  it('falls back to auto when storage cannot be read', () => {
    const storage = {
      getItem: () => {
        throw new Error('blocked');
      },
    };
    expect(readTheme(storage)).toBe('auto');
  });
});

describe('applyTheme', () => {
  it('sets a manual theme attribute', () => {
    applyTheme('dark');
    expect(document.body.getAttribute('data-theme')).toBe('dark');
  });

  it('removes the theme attribute for auto', () => {
    applyTheme('light');
    applyTheme('auto');
    expect(document.body.hasAttribute('data-theme')).toBe(false);
  });
});

describe('cycleTheme', () => {
  it('cycles auto, light, dark and persists each value', () => {
    expect(cycleTheme()).toBe('light');
    expect(localStorage.getItem(THEME_KEY)).toBe('light');
    expect(document.body.getAttribute('data-theme')).toBe('light');

    expect(cycleTheme()).toBe('dark');
    expect(localStorage.getItem(THEME_KEY)).toBe('dark');
    expect(document.body.getAttribute('data-theme')).toBe('dark');

    expect(cycleTheme()).toBe('auto');
    expect(localStorage.getItem(THEME_KEY)).toBe('auto');
    expect(document.body.hasAttribute('data-theme')).toBe(false);
  });

  it('still applies the next theme when storage cannot be written', () => {
    const storage = {
      getItem: () => 'light',
      setItem: () => {
        throw new Error('blocked');
      },
    };
    expect(cycleTheme(storage)).toBe('dark');
    expect(document.body.getAttribute('data-theme')).toBe('dark');
  });
});

describe('theme presentation helpers', () => {
  it('exposes icons and display names', () => {
    expect(THEME_ICONS).toEqual({ auto: '◐', light: '☀', dark: '☾' });
    expect(themeName('auto')).toBe('Auto');
    expect(themeName('light')).toBe('Light');
    expect(themeName('dark')).toBe('Dark');
  });
});
