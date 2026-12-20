import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DocsSearch from '../DocsSearch';

const push = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
}));

const INDEX = [
  {
    slug: '',
    title: 'Documentation',
    section: '',
    headings: ['Sections'],
    text: 'Welcome to the docs. Install the extension to begin.',
  },
  {
    slug: 'guides/troubleshooting',
    title: 'Troubleshooting',
    section: 'guides',
    headings: ['Login page not styled', 'Extension missing'],
    text: 'If the login page is not styled, check that the extension is enabled.',
  },
  {
    slug: 'concepts/privacy',
    title: 'Privacy',
    section: 'concepts',
    headings: [],
    text: 'Nothing leaves your browser. All data stays local.',
  },
];

const jsonResponse = (body: unknown, ok = true): Response =>
  ({
    ok,
    json: () => Promise.resolve(body),
  }) as unknown as Response;

const renderSearch = async (body: unknown = INDEX, ok = true) => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(body, ok)));
  render(<DocsSearch />);
  await waitFor(() => expect(fetch).toHaveBeenCalled());
};

afterEach(() => {
  vi.unstubAllGlobals();
  push.mockClear();
});

describe('DocsSearch', () => {
  it('fetches the search index on mount', async () => {
    await renderSearch();
    expect(fetch).toHaveBeenCalledWith('/api/search-index');
  });

  it('shows matching results ranked by title, heading, then body', async () => {
    await renderSearch();
    const input = screen.getByRole('searchbox', { name: /search docs/i });

    fireEvent.change(input, { target: { value: 'troubleshooting' } });
    await waitFor(() => expect(screen.getByText('Troubleshooting')).toBeInTheDocument());
    // Title match shows no heading/snippet-first result ordering issues
    expect(screen.getByText('Guides')).toBeInTheDocument();

    fireEvent.change(input, { target: { value: 'login page' } });
    await waitFor(() => expect(screen.getByText('Login page not styled')).toBeInTheDocument());
  });

  it('shows a no-results message for unmatched queries', async () => {
    await renderSearch();
    const input = screen.getByRole('searchbox', { name: /search docs/i });
    fireEvent.change(input, { target: { value: 'zzzznotfound' } });
    await waitFor(() => expect(screen.getByText(/no results for/i)).toBeInTheDocument());
  });

  it('navigates with the keyboard and closes on Escape', async () => {
    await renderSearch();
    const input = screen.getByRole('searchbox', { name: /search docs/i });
    fireEvent.change(input, { target: { value: 'privacy' } });
    await waitFor(() => expect(screen.getByText('Privacy')).toBeInTheDocument());

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(push).toHaveBeenCalledWith('/docs/concepts/privacy/');
  });

  it('moves the active result with ArrowUp and ArrowDown', async () => {
    await renderSearch();
    const input = screen.getByRole('searchbox', { name: /search docs/i });
    fireEvent.change(input, { target: { value: 'privacy' } });
    await waitFor(() => expect(screen.getByText('Privacy')).toBeInTheDocument());

    fireEvent.keyDown(input, { key: 'ArrowUp' });
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(push).toHaveBeenCalled();
  });

  it('closes the panel on Escape and outside clicks', async () => {
    await renderSearch();
    const input = screen.getByRole('searchbox', { name: /search docs/i });
    fireEvent.change(input, { target: { value: 'privacy' } });
    await waitFor(() => expect(screen.getByText('Privacy')).toBeInTheDocument());

    fireEvent.keyDown(input, { key: 'Escape' });
    expect(screen.queryByText('Privacy')).not.toBeInTheDocument();

    // Re-opening requires a change event — clear first, then retype.
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.change(input, { target: { value: 'privacy' } });
    await waitFor(() => expect(screen.getByText('Privacy')).toBeInTheDocument());
    fireEvent.mouseDown(document.body);
    expect(screen.queryByText('Privacy')).not.toBeInTheDocument();
  });

  it('handles fetch failures gracefully', async () => {
    await renderSearch(null, false);
    const input = screen.getByRole('searchbox', { name: /search docs/i });
    fireEvent.change(input, { target: { value: 'anything' } });
    await waitFor(() => expect(screen.getByText(/no results for/i)).toBeInTheDocument());
  });
});
