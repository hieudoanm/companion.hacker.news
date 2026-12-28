export type Theme = 'auto' | 'light' | 'dark';

export const THEME_KEY = 'hn-beautify-theme';

export const THEMES: Theme[] = ['auto', 'light', 'dark'];

export const THEME_ICONS: Record<Theme, string> = {
  auto: '◐',
  light: '☀',
  dark: '☾',
};

const isTheme = (value: string | null): value is Theme =>
  value === 'light' || value === 'dark' || value === 'auto';

export const readTheme = (storage?: Pick<Storage, 'getItem'>): Theme => {
  try {
    const stored = (storage ?? localStorage).getItem(THEME_KEY);
    if (isTheme(stored)) return stored;
  } catch {
    // localStorage unavailable
  }
  return 'auto';
};

export const applyTheme = (theme: Theme): void => {
  if (theme === 'auto') {
    document.body.removeAttribute('data-theme');
  } else {
    document.body.setAttribute('data-theme', theme);
  }
};

export const cycleTheme = (
  storage?: Pick<Storage, 'getItem' | 'setItem'>
): Theme => {
  const current = readTheme(storage);
  const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length]!;
  try {
    (storage ?? localStorage).setItem(THEME_KEY, next);
  } catch {
    // localStorage unavailable
  }
  applyTheme(next);
  return next;
};

export const themeName = (theme: Theme): string =>
  theme.charAt(0).toUpperCase() + theme.slice(1);
