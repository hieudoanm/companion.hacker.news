import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Link from 'next/link';
import { PiNewspaper } from 'react-icons/pi';
import { siteName, siteTagline } from '@/lib/site';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('hackernews-theme');if(!t){t='hackernews-dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://hieudoanm.github.io/companion.hacker.news'),
  title: {
    default: `${siteName} — ${siteTagline}`,
    template: `%s | ${siteName}`,
  },
  description:
    'Live Hacker News stories by feed — top, new, best, ask, show, and jobs — fetched client-side from the official Hacker News API.',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48 256x256' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/logo.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/logo.png', sizes: '420x420' }],
  },
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <html
      lang="en"
      data-theme="hackernews-dark"
      suppressHydrationWarning
      className={`h-full scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <header className="border-base-300 border-b">
          <div className="navbar mx-auto w-full max-w-3xl px-5">
            <Link href="/" className="gap-2 text-lg font-bold">
              <PiNewspaper
                aria-hidden="true"
                className="text-primary h-5 w-5"
              />
              {siteName}
            </Link>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
};

export default RootLayout;
