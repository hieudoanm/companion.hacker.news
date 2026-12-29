export const HN_API_BASE = 'https://hacker-news.firebaseio.com/v0';
export const HN_SITE_URL = 'https://news.ycombinator.com';
export const DEFAULT_POST_LIMIT = 30;

export type StoryType = 'top' | 'new' | 'best' | 'ask' | 'show' | 'job';

export interface StoryFeed {
  type: StoryType;
  label: string;
  description: string;
  endpoint: string;
}

export const STORY_FEEDS: readonly StoryFeed[] = [
  {
    type: 'top',
    label: 'Top',
    description: 'The highest-ranked stories on the front page.',
    endpoint: 'topstories',
  },
  {
    type: 'new',
    label: 'New',
    description: 'The newest submissions, freshest first.',
    endpoint: 'newstories',
  },
  {
    type: 'best',
    label: 'Best',
    description: 'Stories with the best ranking over the past 24 hours.',
    endpoint: 'beststories',
  },
  {
    type: 'ask',
    label: 'Ask',
    description: 'Ask HN — questions for the community.',
    endpoint: 'askstories',
  },
  {
    type: 'show',
    label: 'Show',
    description: 'Show HN — things people have made.',
    endpoint: 'showstories',
  },
  {
    type: 'job',
    label: 'Jobs',
    description: 'Job postings from the Who is hiring thread.',
    endpoint: 'jobstories',
  },
] as const;

export const isStoryType = (value: string): value is StoryType =>
  STORY_FEEDS.some((feed) => feed.type === value);

export const storyFeed = (type: StoryType): StoryFeed =>
  STORY_FEEDS.find((feed) => feed.type === type) ?? STORY_FEEDS[0];

export interface HNItem {
  id: number;
  type?: string;
  by?: string;
  time?: number;
  text?: string;
  dead?: boolean;
  deleted?: boolean;
  url?: string;
  title?: string;
  score?: number;
  descendants?: number;
  kids?: number[];
}

export const isHNItem = (value: unknown): value is HNItem => {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === 'number';
};

export const fetchStoryIds = async (
  type: StoryType,
  limit: number = DEFAULT_POST_LIMIT
): Promise<number[]> => {
  const response = await fetch(
    `${HN_API_BASE}/${storyFeed(type).endpoint}.json`
  );
  if (!response.ok) {
    throw new Error(`HN API error: ${response.status}`);
  }
  const data: unknown = await response.json();
  if (!Array.isArray(data)) return [];
  return data
    .filter((id): id is number => typeof id === 'number')
    .slice(0, limit);
};

export const fetchTopStoryIds = async (
  limit: number = DEFAULT_POST_LIMIT
): Promise<number[]> => fetchStoryIds('top', limit);

export const fetchItem = async (id: number): Promise<HNItem | null> => {
  const response = await fetch(`${HN_API_BASE}/item/${id}.json`);
  if (!response.ok) return null;
  const data: unknown = await response.json();
  return isHNItem(data) ? data : null;
};

export const fetchStories = async (
  type: StoryType,
  limit: number = DEFAULT_POST_LIMIT
): Promise<HNItem[]> => {
  const ids = await fetchStoryIds(type, limit);
  const items = await Promise.all(ids.map((id) => fetchItem(id)));
  return items.filter(
    (item): item is HNItem =>
      item !== null &&
      item.type === 'story' &&
      !item.dead &&
      !item.deleted &&
      typeof item.title === 'string'
  );
};

export const fetchTopStories = async (
  limit: number = DEFAULT_POST_LIMIT
): Promise<HNItem[]> => fetchStories('top', limit);

export const itemUrl = (item: HNItem): string =>
  item.url ?? `${HN_SITE_URL}/item?id=${item.id}`;

export const commentsUrl = (item: HNItem): string =>
  `${HN_SITE_URL}/item?id=${item.id}`;

export const hostname = (url: string | undefined): string | null => {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
};

export const timeAgo = (
  unixSeconds: number | undefined,
  now: number = Date.now()
): string => {
  if (typeof unixSeconds !== 'number') return '';
  const seconds = Math.max(0, Math.floor((now - unixSeconds * 1000) / 1000));
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
};
