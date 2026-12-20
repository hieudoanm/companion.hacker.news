import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from '../page';

describe('HomePage', () => {
  it('renders the hero, features and CTA', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { name: /a better hacker news/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /get the extension/i })).toHaveAttribute(
      'href',
      '/downloads',
    );
    expect(screen.getByRole('link', { name: /read top posts/i })).toHaveAttribute(
      'href',
      'https://news.ycombinator.com/',
    );
    expect(screen.getByText(/sign-in pages, beautified/i)).toBeInTheDocument();
    expect(screen.getByText(/top posts, live/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /what’s inside/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /ready when you are/i })).toBeInTheDocument();
  });
});
