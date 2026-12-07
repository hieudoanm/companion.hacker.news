import { describe, expect, it } from 'vitest';
import { repositoryUrl, siteName, siteTagline, siteUrl } from '../site';

describe('site constants', () => {
  it('exposes the repository URL', () => {
    expect(repositoryUrl).toBe('https://github.com/hieudoanm/companion.hacker.news');
  });

  it('defaults the site URL to GitHub Pages', () => {
    expect(siteUrl).toBe('https://hieudoanm.github.io/companion.hacker.news');
  });

  it('exposes name and tagline', () => {
    expect(siteName).toBe('Hacker News Companion');
    expect(siteTagline).toContain('Hacker News');
  });
});
