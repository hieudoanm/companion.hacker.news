import type { Metadata } from 'next';
import type { FC } from 'react';
import SwaggerClient from '@/components/swagger/SwaggerClient';
import { siteName } from '@/lib/site';

const BASE = process.env.NODE_ENV === 'production' ? '/companion.hacker.news' : '';
const SPEC_URL = `${BASE}/openapi/companion.hacker.news.yaml`;

export const metadata: Metadata = {
  title: 'API Reference',
  description:
    'Interactive API documentation for the official Hacker News Firebase API — items, users, story feeds, and live data endpoints.',
  alternates: { canonical: '/swagger/' },
  openGraph: {
    title: `API Reference | ${siteName}`,
    description:
      'Interactive API documentation for the official Hacker News Firebase API — items, users, story feeds, and live data endpoints.',
    url: '/swagger/',
    type: 'website',
  },
};

const SwaggerPage: FC = () => {
  return (
    <section className='py-8'>
      <SwaggerClient specUrl={SPEC_URL} />
    </section>
  );
};

export default SwaggerPage;
