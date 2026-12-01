import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ThemeToggle, { DARK_THEME, LIGHT_THEME, THEME_STORAGE_KEY } from '../ThemeToggle';

describe('ThemeToggle', () => {
  it('toggles data-theme and persists to localStorage', () => {
    document.documentElement.setAttribute('data-theme', LIGHT_THEME);
    localStorage.clear();
    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: /toggle dark mode/i });
    fireEvent.click(button);

    expect(document.documentElement.getAttribute('data-theme')).toBe(DARK_THEME);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe(DARK_THEME);

    fireEvent.click(button);
    expect(document.documentElement.getAttribute('data-theme')).toBe(LIGHT_THEME);
  });
});
