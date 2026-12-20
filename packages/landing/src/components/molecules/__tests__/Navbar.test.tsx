import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Navbar from '../Navbar';

const props = {
  name: 'Hacker News Companion',
  logoSrc: '/logo.svg',
  links: [
    { label: 'Posts', href: '/posts/' },
    { label: 'Downloads', href: '/downloads/' },
  ],
  githubUrl: 'https://github.com/hieudoanm/companion.hacker.news',
};

describe('Navbar', () => {
  it('renders the brand and nav links', () => {
    render(<Navbar {...props} />);
    expect(screen.getByRole('link', { name: /Hacker News Companion/i })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByRole('link', { name: /posts/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /downloads/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', props.githubUrl);
  });

  it('renders external links as anchors', () => {
    render(<Navbar {...props} links={[{ label: 'HN', href: 'https://news.ycombinator.com' }]} />);
    const link = screen.getAllByRole('link', { name: /hn/i })[0];
    expect(link).toHaveAttribute('href', 'https://news.ycombinator.com');
  });

  it('renders dropdown groups when provided', () => {
    render(
      <Navbar
        {...props}
        groups={[{ label: 'Docs', items: [{ label: 'Guide', href: '/docs/' }] }]}
      />,
    );
    const toggle = screen.getByRole('button', { name: /docs/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggle);
    expect(screen.getByRole('link', { name: /guide/i })).toBeInTheDocument();
  });

  it('toggles the dropdown closed on navigate', () => {
    render(
      <Navbar
        {...props}
        groups={[{ label: 'Docs', items: [{ label: 'Guide', href: '/docs/' }] }]}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /docs/i }));
    fireEvent.click(screen.getByRole('link', { name: /guide/i }));
    expect(screen.queryByRole('link', { name: /guide/i })).toBeNull();
  });
});
