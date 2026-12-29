import type { Metadata } from 'next';
import type { FC } from 'react';
import { notFound } from 'next/navigation';
import { PiArrowSquareOut } from 'react-icons/pi';

import SectionHead from '@/components/molecules/SectionHead';
import PostsClient from '@/components/posts/PostsClient';
import StoryTypeNav from '@/components/posts/StoryTypeNav';
import { siteName, siteUrl } from '@/lib/site';
import {
  isStoryType,
  storyFeed,
  STORY_FEEDS,
  type StoryType,
} from '@/lib/posts';

type Params = Promise<{ type: string }>;

export function generateStaticParams() {
  return STORY_FEEDS.map((feed) => ({ type: feed.type }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { type } = await params;
  if (!isStoryType(type)) return {};
  const feed = storyFeed(type);
  return {
    title: `${feed.label} Posts`,
    description: `${feed.description} Live from the official Hacker News API.`,
    alternates: { canonical: `${siteUrl}/${feed.type}` },
    openGraph: {
      title: `${feed.label} Posts | ${siteName}`,
      description: `${feed.description} Live from the official Hacker News API.`,
      url: `${siteUrl}/${feed.type}`,
      type: 'website',
    },
  };
}

type PageProps = { params: Params };

const StoryTypePage: FC<PageProps> = async ({ params }) => {
  const { type } = await params;
  if (!isStoryType(type)) notFound();
  const storyType: StoryType = type;
  const feed = storyFeed(storyType);

  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-3xl px-5">
        <SectionHead
          title={`${feed.label} stories`}
          description={
            <>
              {feed.description} Fetched client-side from the{' '}
              <a
                className="link link-primary"
                href="https://github.com/HackerNews/API"
                target="_blank"
                rel="noopener noreferrer">
                official Hacker News API
              </a>
              .{' '}
              <a
                className="link link-primary inline-flex items-center gap-1"
                href="https://news.ycombinator.com"
                target="_blank"
                rel="noopener noreferrer">
                View on news.ycombinator.com <PiArrowSquareOut />
              </a>
            </>
          }
        />
        <StoryTypeNav active={storyType} />
        <div className="card border-base-300 bg-base-100 border">
          <PostsClient type={storyType} />
        </div>
      </div>
    </section>
  );
};

export default StoryTypePage;
