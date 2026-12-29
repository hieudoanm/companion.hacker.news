'use client';

import type { FC } from 'react';
import { useEffect, useState } from 'react';
import {
  PiArrowSquareOut,
  PiChatCircle,
  PiClock,
  PiTrendUp,
} from 'react-icons/pi';
import {
  commentsUrl,
  fetchStories,
  hostname,
  itemUrl,
  timeAgo,
  type HNItem,
  type StoryType,
} from '@/lib/posts';

type Status = 'loading' | 'error' | 'ready';

const PostRow: FC<{ item: HNItem; rank: number; now: number }> = ({
  item,
  rank,
  now,
}) => {
  const domain = hostname(item.url);
  const points = item.score ?? 0;
  const comments = item.descendants ?? 0;

  return (
    <li className="border-base-300 flex gap-4 border-b px-5 py-4 last:border-b-0">
      <span className="text-base-content/40 w-8 shrink-0 pt-0.5 text-right font-mono text-sm tabular-nums">
        {rank}.
      </span>
      <div className="min-w-0">
        <a
          className="text-base-content hover:text-primary inline-flex items-baseline gap-1.5 text-lg leading-snug font-bold break-words transition-colors"
          href={itemUrl(item)}
          target="_blank"
          rel="noopener noreferrer">
          {item.title}
          {domain ? (
            <span className="text-base-content/40 text-xs font-normal">
              ({domain})
            </span>
          ) : null}
          <PiArrowSquareOut
            aria-hidden="true"
            className="h-3.5 w-3.5 self-center"
          />
        </a>
        <p className="text-base-content/60 mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">
          <span className="inline-flex items-center gap-1">
            <PiTrendUp aria-hidden="true" className="h-3.5 w-3.5" />
            {points} point{points === 1 ? '' : 's'}
          </span>
          <span aria-hidden="true">·</span>
          <span>by {item.by ?? 'unknown'}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <PiClock aria-hidden="true" className="h-3.5 w-3.5" />
            {timeAgo(item.time, now)}
          </span>
          <span aria-hidden="true">·</span>
          <a
            className="link link-primary inline-flex items-center gap-1"
            href={commentsUrl(item)}
            target="_blank"
            rel="noopener noreferrer">
            <PiChatCircle aria-hidden="true" className="h-3.5 w-3.5" />
            {comments} comment{comments === 1 ? '' : 's'}
          </a>
        </p>
      </div>
    </li>
  );
};

const PostsClient: FC<{ type: StoryType }> = ({ type }) => {
  const [status, setStatus] = useState<Status>('loading');
  const [posts, setPosts] = useState<HNItem[]>([]);
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    let cancelled = false;
    fetchStories(type)
      .then((items) => {
        if (cancelled) return;
        setPosts(items);
        setNow(Date.now());
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, [type]);

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center gap-3 px-5 py-16">
        <span className="loading loading-spinner loading-md text-primary" />
        <span className="text-base-content/60 text-sm">
          Loading stories from the Hacker News API…
        </span>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="px-5 py-16 text-center">
        <p className="text-base-content mb-2 font-semibold">
          Could not load posts
        </p>
        <p className="text-base-content/60 text-sm">
          The Hacker News Firebase API may be unreachable. Try refreshing the
          page.
        </p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <p className="text-base-content/60 px-5 py-16 text-center">
        No stories found.
      </p>
    );
  }

  return (
    <ol>
      {posts.map((item, index) => (
        <PostRow key={item.id} item={item} rank={index + 1} now={now} />
      ))}
    </ol>
  );
};

export default PostsClient;
