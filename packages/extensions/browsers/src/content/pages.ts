export const HN_HOST = 'news.ycombinator.com';

export const TARGET_PATHS = ['/login', '/forgot', '/forget'] as const;

export const isTargetUrl = (url: string): boolean => {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:' || parsed.hostname !== HN_HOST) return false;
  const path = parsed.pathname.replace(/\/+$/, '') || '/';
  return (TARGET_PATHS as readonly string[]).includes(path);
};
