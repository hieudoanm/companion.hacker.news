import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PostsPage from '../page';

describe('PostsPage', () => {
  it('renders a card for every story feed', () => {
    render(<PostsPage />);
    expect(
      screen.getByRole('heading', { name: /posts on hacker news/i })
    ).toBeInTheDocument();
    for (const type of ['top', 'new', 'best', 'ask', 'show', 'job']) {
      const link = document.querySelector(`a[href="/${type}"]`);
      expect(link).not.toBeNull();
    }
    expect(
      screen.getByText('Ask HN — questions for the community.')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /official hacker news api/i })
    ).toHaveAttribute('href', 'https://github.com/HackerNews/API');
  });
});
