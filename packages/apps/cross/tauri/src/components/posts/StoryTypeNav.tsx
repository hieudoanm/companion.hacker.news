import type { FC } from 'react';
import Link from 'next/link';
import {
  PiBriefcase,
  PiClock,
  PiMonitorPlay,
  PiQuestion,
  PiStar,
  PiTrophy,
} from 'react-icons/pi';
import type { IconType } from 'react-icons';
import { STORY_FEEDS, type StoryType } from '@/lib/posts';

const FEED_ICONS: Record<StoryType, IconType> = {
  top: PiTrophy,
  new: PiClock,
  best: PiStar,
  ask: PiQuestion,
  show: PiMonitorPlay,
  job: PiBriefcase,
};

const StoryTypeNav: FC<{ active: StoryType }> = ({ active }) => {
  return (
    <nav aria-label="Story types" className="mb-6 flex flex-wrap gap-2">
      {STORY_FEEDS.map((feed) => {
        const Icon = FEED_ICONS[feed.type];
        return (
          <Link
            key={feed.type}
            href={`/${feed.type}/`}
            aria-current={feed.type === active ? 'page' : undefined}
            className={`btn btn-sm gap-1.5 ${feed.type === active ? 'btn-primary' : 'btn-ghost'}`}>
            <Icon aria-hidden="true" className="h-4 w-4" />
            {feed.label}
          </Link>
        );
      })}
    </nav>
  );
};

export default StoryTypeNav;
