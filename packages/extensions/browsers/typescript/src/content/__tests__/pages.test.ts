import { describe, expect, it } from 'vitest';
import { HN_HOST, isTargetUrl, TARGET_PATHS } from '@/content/pages';

describe('isTargetUrl', () => {
  it('matches the login page', () => {
    expect(isTargetUrl('https://news.ycombinator.com/login')).toBe(true);
  });

  it('matches the forgot password page', () => {
    expect(isTargetUrl('https://news.ycombinator.com/forgot')).toBe(true);
    expect(isTargetUrl('https://news.ycombinator.com/forget')).toBe(true);
  });

  it('matches with trailing slash and query string', () => {
    expect(isTargetUrl('https://news.ycombinator.com/login/?go=submit')).toBe(
      true
    );
    expect(isTargetUrl('https://news.ycombinator.com/login?goto=jobs')).toBe(
      true
    );
  });

  it('rejects other HN pages', () => {
    expect(isTargetUrl('https://news.ycombinator.com/')).toBe(false);
    expect(isTargetUrl('https://news.ycombinator.com/item?id=1')).toBe(false);
    expect(isTargetUrl('https://news.ycombinator.com/loginx')).toBe(false);
  });

  it('rejects other hosts', () => {
    expect(isTargetUrl('https://example.com/login')).toBe(false);
    expect(isTargetUrl('http://news.ycombinator.com/login')).toBe(false);
    expect(isTargetUrl('not a url')).toBe(false);
  });

  it('exposes the expected host and paths', () => {
    expect(HN_HOST).toBe('news.ycombinator.com');
    expect(TARGET_PATHS).toContain('/login');
    expect(TARGET_PATHS).toContain('/forgot');
  });
});
