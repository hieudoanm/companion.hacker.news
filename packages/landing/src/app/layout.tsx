import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import { siteName, siteTagline, siteUrl } from '@/lib/site';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('hackernews-theme');if(!t){t='hackernews-dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

const GITHUB = 'https://github.com/hieudoanm/companion.hacker.news';
const BASE = process.env.NODE_ENV === 'production' ? '/companion.hacker.news' : '';
const LOGO =
  process.env.NODE_ENV === 'production' ? '/companion.hacker.news/logo.svg' : '/logo.svg';
const NAV_LINKS = [
  { label: 'Docs', href: '/docs/', icon: 'book' },
  { label: 'Posts', href: '/posts/', icon: 'newspaper' },
  { label: 'API', href: '/swagger/', icon: 'code' },
  { label: 'Downloads', href: '/downloads/', icon: 'download' },
];

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? siteUrl),
  title: {
    default: `${siteName} — ${siteTagline}`,
    template: `%s | ${siteName}`,
  },
  description:
    'A browser extension that prettifies the Hacker News login and password-reset pages, plus a live mirror of the top stories via the official Hacker News API.',
  manifest: `${BASE}/manifest.json`,
  icons: {
    icon: [
      { url: `${BASE}/favicon.ico`, sizes: '16x16 32x32 48x48 256x256' },
      { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' },
      { url: `${BASE}/logo.svg`, type: 'image/svg+xml' },
    ],
    apple: [{ url: `${BASE}/logo.png`, sizes: '420x420' }],
  },
  keywords: [
    'Hacker News',
    'browser extension',
    'news.ycombinator.com',
    'top stories',
    'Hacker News API',
  ],
  authors: [{ name: 'hieudoan', url: 'https://github.com/hieudoanm' }],
  category: 'news',
  alternates: {
    languages: {
      en: siteUrl,
      'x-default': siteUrl,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: `${siteName} — ${siteTagline}`,
    description:
      'A browser extension that prettifies the Hacker News login and password-reset pages, plus a live mirror of the top stories via the official Hacker News API.',
    url: siteUrl,
    type: 'website',
    siteName,
    images: [`${BASE}/og.png`],
  },
  twitter: {
    card: 'summary',
    title: `${siteName} — ${siteTagline}`,
    description:
      'A browser extension that prettifies the Hacker News login and password-reset pages, plus a live mirror of the top stories via the official Hacker News API.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: siteName,
      url: siteUrl,
      description: siteTagline,
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Hacker News Sign-in Beautifier',
      applicationCategory: 'BrowserApplication',
      description:
        'Browser extension that prettifies the Hacker News login and password-reset pages.',
      url: siteUrl,
      codeRepository: GITHUB,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ],
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <html
      lang='en'
      data-theme='hackernews-dark'
      suppressHydrationWarning
      className={`h-full scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
      <body className='flex min-h-full flex-col'>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <Navbar name='companion.hacker.news' logoSrc={LOGO} links={NAV_LINKS} githubUrl={GITHUB} />
        <main className='flex-1'>{children}</main>
        <Footer
          name='companion.hacker.news'
          tagline='Sign-in beautifier & top posts · MIT'
          githubUrl={GITHUB}
        />
      </body>
    </html>
  );
};

export default RootLayout;
