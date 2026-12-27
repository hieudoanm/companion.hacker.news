import type { Metadata } from 'next';
import type { FC } from 'react';
import {
  PiBrowser,
  PiDeviceMobile,
  PiDownloadSimple,
  PiLightning,
  PiNewspaper,
  PiShieldCheck,
} from 'react-icons/pi';

import CTA from '@/components/molecules/CTA';
import Features, { type Feature } from '@/components/molecules/Features';
import Hero from '@/components/molecules/Hero';
import LoginDemo from '@/components/demo/LoginDemo';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const FEATURES: Feature[] = [
  {
    title: 'Sign-in pages, beautified',
    body: 'The login, create-account, and password-reset pages get a clean card layout in the official Hacker News palette — orange on paper, with dark mode.',
    icon: PiBrowser,
  },
  {
    title: 'Top posts, live',
    body: 'A mirror of the current top stories in the Android and iOS apps, fetched client-side from the official Hacker News Firebase API — no backend required.',
    icon: PiNewspaper,
  },
  {
    title: 'Zero overhead',
    body: 'A tiny content script that only runs on the three auth pages. No background scripts, no network requests, no extra permissions.',
    icon: PiLightning,
  },
  {
    title: 'Mobile apps, too',
    body: 'The same site ships as a Tauri app for Android and iOS — run pnpm --filter @hacker.news.companion/mobile tauri:android:dev or pnpm --filter @hacker.news.companion/mobile tauri:ios:dev to build and install it on a device.',
    icon: PiDeviceMobile,
  },
  {
    title: 'Manifest V2 + V3',
    body: 'Ships both builds from the same source: MV3 for modern Chrome, Edge, and Firefox, MV2 for legacy browsers.',
    icon: PiShieldCheck,
  },
];

const HomePage: FC = () => {
  return (
    <>
      <Hero
        title={
          <>
            A better <span className='text-primary'>Hacker News</span>, one page at a time
          </>
        }
        description='A browser extension that prettifies the login and password-reset pages, plus Tauri mobile apps for Android and iOS with a live mirror of the top stories via the official Hacker News API.'
        primary={{ label: 'Get the extension', href: '/downloads/', icon: PiDownloadSimple }}
        secondary={{
          label: 'Read top posts',
          href: 'https://news.ycombinator.com/',
          external: true,
          icon: PiNewspaper,
        }}
        stats={[
          { value: '3', label: 'pages styled' },
          { value: 'MV2+V3', label: 'manifest builds' },
          { value: '0', label: 'network requests' },
        ]}>
        <LoginDemo />
      </Hero>
      <Features
        title='What’s inside'
        description='Small tools for the site we all read.'
        features={FEATURES}
      />
      <CTA
        title='Ready when you are'
        description='Install the extension in seconds, or get the mobile app for the top posts.'
        primary={{ label: 'Downloads', href: '/downloads/', icon: PiDownloadSimple }}
        secondary={{
          label: 'Top posts',
          href: 'https://news.ycombinator.com/',
          external: true,
          icon: PiNewspaper,
        }}
      />
    </>
  );
};

export default HomePage;
