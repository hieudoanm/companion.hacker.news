import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import PostsClient from '../PostsClient';
import { fetchStories } from '@/lib/posts';
import type { HNItem } from '@/lib/posts';

vi.mock('@/lib/posts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/posts')>();
  return { ...actual, fetchStories: vi.fn() };
});

const mockedFetch = vi.mocked(fetchStories);

const story = (id: number, overrides: Partial<HNItem> = {}): HNItem => ({
  id,
  type: 'story',
  title: `Story ${id}`,
  url: `https://example.com/${id}`,
  score: 10,
  by: 'pg',
  time: Math.floor(Date.now() / 1000) - 3600,
  descendants: 3,
  ...overrides,
});

describe('PostsClient', () => {
  beforeEach(() => {
    mockedFetch.mockReset();
  });

  it('fetches the requested story type and renders the list', async () => {
    mockedFetch.mockResolvedValue([story(1), story(2, { url: undefined })]);
    render(<PostsClient type='ask' />);

    expect(screen.getByText(/loading stories/i)).toBeInTheDocument();

    await waitFor(() => expect(screen.getByText('Story 1')).toBeInTheDocument());
    expect(mockedFetch).toHaveBeenCalledWith('ask');
    expect(screen.getByText('Story 2')).toBeInTheDocument();
    expect(screen.getByText('(example.com)')).toBeInTheDocument();
    expect(screen.getAllByText(/comments/)).toHaveLength(2);
  });

  it('refetches when the type prop changes', async () => {
    mockedFetch.mockResolvedValue([story(1)]);
    const { rerender } = render(<PostsClient type='top' />);
    await waitFor(() => expect(screen.getByText('Story 1')).toBeInTheDocument());

    mockedFetch.mockResolvedValue([story(9)]);
    rerender(<PostsClient type='new' />);
    await waitFor(() => expect(mockedFetch).toHaveBeenCalledWith('new'));
    await waitFor(() => expect(screen.getByText('Story 9')).toBeInTheDocument());
  });

  it('shows an error state when fetching fails', async () => {
    mockedFetch.mockRejectedValue(new Error('down'));
    render(<PostsClient type='top' />);
    await waitFor(() => expect(screen.getByText('Could not load posts')).toBeInTheDocument());
  });

  it('shows an empty state when there are no stories', async () => {
    mockedFetch.mockResolvedValue([]);
    render(<PostsClient type='job' />);
    await waitFor(() => expect(screen.getByText('No stories found.')).toBeInTheDocument());
  });
});
