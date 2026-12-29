import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  commentsUrl,
  fetchItem,
  fetchTopStories,
  fetchTopStoryIds,
  hostname,
  isHNItem,
  itemUrl,
  timeAgo,
  type HNItem,
} from '../posts';

const jsonResponse = (body: unknown, ok = true, status = 200): Response =>
  ({
    ok,
    status,
    json: () => Promise.resolve(body),
  }) as unknown as Response;

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('fetchTopStoryIds', () => {
  it('fetches and truncates ids', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse([1, 2, 3, 'x', 4]))
    );
    await expect(fetchTopStoryIds(3)).resolves.toEqual([1, 2, 3]);
    expect(fetch).toHaveBeenCalledWith(
      'https://hacker-news.firebaseio.com/v0/topstories.json'
    );
  });

  it('throws on non-ok responses', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse(null, false, 500))
    );
    await expect(fetchTopStoryIds()).rejects.toThrow('HN API error: 500');
  });

  it('returns empty array for non-array payloads', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse({ nope: true }))
    );
    await expect(fetchTopStoryIds()).resolves.toEqual([]);
  });
});

describe('fetchItem', () => {
  it('returns a valid item', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse({ id: 42, title: 'Hi' }))
    );
    await expect(fetchItem(42)).resolves.toMatchObject({ id: 42 });
    expect(fetch).toHaveBeenCalledWith(
      'https://hacker-news.firebaseio.com/v0/item/42.json'
    );
  });

  it('returns null on non-ok or invalid payloads', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse(null, false, 404))
    );
    await expect(fetchItem(1)).resolves.toBeNull();

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse({ title: 'no id' }))
    );
    await expect(fetchItem(2)).resolves.toBeNull();
  });
});

describe('fetchTopStories', () => {
  const story = (id: number): HNItem => ({
    id,
    type: 'story',
    title: `Story ${id}`,
    url: `https://example.com/${id}`,
  });

  it('fetches ids then items, filtering dead and non-stories', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation((url: string) => {
        if (url.endsWith('topstories.json')) {
          return Promise.resolve(jsonResponse([1, 2, 3, 4]));
        }
        const id = Number(url.match(/item\/(\d+)/)?.[1]);
        const items: Record<number, unknown> = {
          1: story(1),
          2: { ...story(2), dead: true },
          3: { id: 3, type: 'comment', text: 'nope' },
          4: story(4),
        };
        return Promise.resolve(jsonResponse(items[id] ?? null));
      })
    );

    const stories = await fetchTopStories(10);
    expect(stories.map((s) => s.id)).toEqual([1, 4]);
  });
});

describe('isHNItem', () => {
  it('validates the minimal shape', () => {
    expect(isHNItem({ id: 1 })).toBe(true);
    expect(isHNItem({})).toBe(false);
    expect(isHNItem(null)).toBe(false);
    expect(isHNItem('x')).toBe(false);
  });
});

describe('itemUrl / commentsUrl / hostname', () => {
  it('prefers the external url for items', () => {
    expect(itemUrl({ id: 1, url: 'https://a.b/c' })).toBe('https://a.b/c');
    expect(itemUrl({ id: 7 })).toBe('https://news.ycombinator.com/item?id=7');
    expect(commentsUrl({ id: 7 })).toBe(
      'https://news.ycombinator.com/item?id=7'
    );
  });

  it('extracts hostnames safely', () => {
    expect(hostname('https://www.example.com/x')).toBe('example.com');
    expect(hostname('not a url')).toBeNull();
    expect(hostname(undefined)).toBeNull();
  });
});

describe('timeAgo', () => {
  const now = 1_700_000_000_000;

  it('formats each bucket', () => {
    const at = (msAgo: number) => Math.floor((now - msAgo) / 1000);
    expect(timeAgo(at(30_000), now)).toBe('30s ago');
    expect(timeAgo(at(5 * 60_000), now)).toBe('5m ago');
    expect(timeAgo(at(3 * 3_600_000), now)).toBe('3h ago');
    expect(timeAgo(at(2 * 86_400_000), now)).toBe('2d ago');
    expect(timeAgo(at(45 * 86_400_000), now)).toBe('1mo ago');
    expect(timeAgo(at(400 * 86_400_000), now)).toBe('1y ago');
  });

  it('handles missing and future timestamps', () => {
    expect(timeAgo(undefined, now)).toBe('');
    expect(timeAgo(now / 1000 + 60, now)).toBe('0s ago');
  });
});

describe('story feeds', () => {
  it('exposes all HN story endpoints', async () => {
    const { STORY_FEEDS, isStoryType, storyFeed } = await import('../posts');
    expect(STORY_FEEDS.map((f) => f.type)).toEqual([
      'top',
      'new',
      'best',
      'ask',
      'show',
      'job',
    ]);
    expect(isStoryType('ask')).toBe(true);
    expect(isStoryType('bogus')).toBe(false);
    expect(storyFeed('job').endpoint).toBe('jobstories');
    expect(storyFeed('top').endpoint).toBe('topstories');
    // unknown type falls back to the first feed
    expect(storyFeed('bogus' as never).type).toBe('top');
  });

  it('fetchStoryIds hits the typed endpoint', async () => {
    const { fetchStoryIds } = await import('../posts');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse([9, 8])));
    await expect(fetchStoryIds('new', 1)).resolves.toEqual([9]);
    expect(fetch).toHaveBeenCalledWith(
      'https://hacker-news.firebaseio.com/v0/newstories.json'
    );
  });

  it('fetchStories filters non-stories per type', async () => {
    const { fetchStories } = await import('../posts');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation((url: string) => {
        if (url.endsWith('askstories.json')) {
          return Promise.resolve(jsonResponse([1, 2]));
        }
        const id = Number(url.match(/item\/(\d+)/)?.[1]);
        const items: Record<number, unknown> = {
          1: { id: 1, type: 'story', title: 'Ask?' },
          2: { id: 2, type: 'job', title: 'Job' },
        };
        return Promise.resolve(jsonResponse(items[id] ?? null));
      })
    );
    const stories = await fetchStories('ask');
    expect(stories.map((s) => s.id)).toEqual([1]);
  });
});
