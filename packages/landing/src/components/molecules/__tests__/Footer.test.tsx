import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Footer from '../Footer';

const props = {
  name: 'companion.hacker.news',
  tagline: 'Sign-in beautifier & top posts · MIT',
  githubUrl: 'https://github.com/hieudoanm/companion.hacker.news',
};

describe('Footer', () => {
  it('renders name, tagline, and footer nav links', () => {
    render(<Footer {...props} />);
    expect(screen.getByText(/companion\.hacker\.news/)).toBeInTheDocument();
    expect(screen.getByText(/sign-in beautifier/i)).toBeInTheDocument();
    const nav = screen.getByRole('navigation', { name: 'Footer' });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', props.githubUrl);
    expect(screen.getByRole('link', { name: /readme/i })).toHaveAttribute(
      'href',
      `${props.githubUrl}#readme`,
    );
  });
});
