import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import StoryTypePage, {
  generateMetadata,
  generateStaticParams,
  dynamicParams,
} from '../page';
import { fetchStories } from '@/lib/posts';
import type { HNItem } from '@/lib/posts';

vi.mock('@/lib/posts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/posts')>();
  return { ...actual, fetchStories: vi.fn() };
});

vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  }),
}));

const mockedFetch = vi.mocked(fetchStories);

const story: HNItem = {
  id: 1,
  type: 'story',
  title: 'A test story',
  url: 'https://example.com/story',
  score: 42,
  by: 'pg',
  time: Math.floor(Date.now() / 1000) - 60,
  descendants: 7,
};

const params = (type: string) => Promise.resolve({ type });

describe('StoryTypePage', () => {
  beforeEach(() => {
    mockedFetch.mockReset();
    mockedFetch.mockResolvedValue([story]);
  });

  it('generates static params for every feed and disables dynamic params', () => {
    expect(generateStaticParams().map((p) => p.type)).toEqual([
      'top',
      'new',
      'best',
      'ask',
      'show',
      'job',
    ]);
    expect(dynamicParams).toBe(false);
  });

  it('renders the feed heading, nav and posts', async () => {
    render(await StoryTypePage({ params: params('ask') }));
    expect(
      screen.getByRole('heading', { name: /ask stories/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('navigation', { name: /story types/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^top$/i })).toHaveAttribute(
      'href',
      '/top'
    );
    await waitFor(() =>
      expect(screen.getByText('A test story')).toBeInTheDocument()
    );
    expect(screen.getByText('(example.com)')).toBeInTheDocument();
  });

  it('calls notFound for unknown types', async () => {
    await expect(StoryTypePage({ params: params('bogus') })).rejects.toThrow(
      'NEXT_NOT_FOUND'
    );
  });

  it('generates metadata for a valid feed type', async () => {
    const meta = await generateMetadata({ params: params('ask') });
    expect(meta.title).toBe('Ask Posts');
    expect(meta.alternates?.canonical).toContain('/ask');
    expect(meta.openGraph?.url).toContain('/ask');
  });

  it('returns empty metadata for unknown types', async () => {
    const meta = await generateMetadata({ params: params('bogus') });
    expect(meta).toEqual({});
  });
});
