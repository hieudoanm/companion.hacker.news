import type { Metadata } from 'next';
import type { FC } from 'react';
import Link from 'next/link';
import { PiArrowSquareOut } from 'react-icons/pi';

import SectionHead from '@/components/molecules/SectionHead';
import { siteName } from '@/lib/site';
import { STORY_FEEDS } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Posts',
  description:
    'Browse Hacker News stories by type — top, new, best, ask, show, and jobs — live from the official Hacker News API.',
  alternates: { canonical: '/' },
  openGraph: {
    title: `Posts | ${siteName}`,
    description:
      'Browse Hacker News stories by type — top, new, best, ask, show, and jobs — live from the official Hacker News API.',
    url: '/',
    type: 'website',
  },
};

const PostsPage: FC = () => {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-3xl px-5">
        <SectionHead
          title="Posts on Hacker News"
          description={
            <>
              Stories fetched client-side from the{' '}
              <a
                className="link link-primary"
                href="https://github.com/HackerNews/API"
                target="_blank"
                rel="noopener noreferrer">
                official Hacker News API
              </a>
              . Pick a feed:{' '}
              <a
                className="link link-primary inline-flex items-center gap-1"
                href="https://news.ycombinator.com"
                target="_blank"
                rel="noopener noreferrer">
                or view on news.ycombinator.com <PiArrowSquareOut />
              </a>
            </>
          }
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {STORY_FEEDS.map((feed) => (
            <Link
              key={feed.type}
              href={`/${feed.type}/`}
              className="card border-base-300 bg-base-100 hover:border-primary border p-5 transition-colors">
              <h2 className="text-base-content m-0 text-lg font-bold">
                {feed.label}
              </h2>
              <p className="text-base-content/60 mt-1 text-sm">
                {feed.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PostsPage;
