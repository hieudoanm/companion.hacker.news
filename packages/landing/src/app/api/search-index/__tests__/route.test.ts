import { describe, expect, it } from 'vitest';
import { GET } from '../route';

describe('GET /api/search-index', () => {
  it('returns a JSON array of searchable doc entries', async () => {
    const res = GET();
    expect(res.status).toBe(200);
    const index = (await res.json()) as {
      slug: string;
      title: string;
      section: string;
      headings: string[];
      text: string;
    }[];

    expect(index.length).toBeGreaterThan(0);
    const overview = index.find((e) => e.slug === '');
    expect(overview?.title).toBe('Documentation');
    for (const entry of index) {
      expect(entry.title).toBeTruthy();
      expect(entry.text.length).toBeGreaterThan(0);
      expect(Array.isArray(entry.headings)).toBe(true);
    }
    expect(index.some((e) => e.slug === 'guides/troubleshooting')).toBe(true);
  });
});
