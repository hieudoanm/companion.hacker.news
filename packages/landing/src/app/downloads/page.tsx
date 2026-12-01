import type { Metadata } from 'next';
import type { FC } from 'react';
import type { IconType } from 'react-icons';
import {
  PiAndroidLogo,
  PiAppleLogo,
  PiBrowser,
  PiDeviceMobile,
  PiDownloadSimple,
  PiFire,
  PiTerminal,
} from 'react-icons/pi';

import SectionHead from '@/components/molecules/SectionHead';
import {
  browserExtensionDownloads,
  mobileAppDownloads,
  releasePageUrl,
  type DownloadItem,
} from '@/lib/downloads';
import { repositoryUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Downloads',
  description:
    'Download the Hacker News browser extension and mobile apps for Chrome, Edge, Brave, Firefox, Android, and iOS.',
  alternates: { canonical: '/downloads/' },
};

const GITHUB = repositoryUrl;
const RELEASE_PAGE = releasePageUrl;

const ICONS: Record<string, IconType> = {
  Chromium: PiBrowser,
  Firefox: PiFire,
  Android: PiAndroidLogo,
  iOS: PiAppleLogo,
};

interface Cell {
  name: string;
  icon: IconType;
  desc: string;
  assets: { label: string; href: string }[];
}

const toCell = (item: DownloadItem): Cell => ({
  name: item.platform,
  icon: ICONS[item.platform] ?? PiBrowser,
  desc: item.description,
  assets: item.links,
});

const DownloadCard: FC<{ cell: Cell }> = ({ cell }) => (
  <article className='card border-base-300 bg-base-100 border p-6'>
    <div className='bg-accent/10 text-accent mb-3.5 flex h-11 w-11 items-center justify-center rounded-lg'>
      <cell.icon className='h-6 w-6' />
    </div>
    <h3 className='text-base-content m-0 mb-2 text-lg leading-tight text-balance'>{cell.name}</h3>
    <p className='text-base-content/60 mb-5 text-sm'>{cell.desc}</p>
    <div className='flex flex-wrap gap-2'>
      {cell.assets.map((asset) => (
        <a key={asset.href} href={asset.href} className='btn btn-primary btn-sm gap-1.5'>
          <PiDownloadSimple aria-hidden='true' className='h-4 w-4' />
          {asset.label}
        </a>
      ))}
    </div>
  </article>
);

const DownloadsPage: FC = () => {
  const browserCells = browserExtensionDownloads.map(toCell);
  const mobileCells = mobileAppDownloads.map(toCell);

  return (
    <section className='py-20'>
      <div className='mx-auto w-full max-w-6xl px-5'>
        <SectionHead
          title='Downloads'
          description='Browser extensions and mobile apps are attached to the latest GitHub release.'
        />

        {/* Browser extensions */}
        <div className='mb-12'>
          <div className='mb-5 flex items-center gap-3'>
            <PiBrowser className='text-primary h-6 w-6' />
            <h2 className='text-base-content m-0 text-xl font-bold'>Browser extension</h2>
          </div>
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
            {browserCells.map((cell) => (
              <DownloadCard key={cell.name} cell={cell} />
            ))}
          </div>
          <div className='bg-base-200 mt-6 rounded-2xl p-6'>
            <h3 className='text-base-content m-0 mb-2 flex items-center gap-2 text-lg'>
              <PiTerminal className='h-5 w-5' />
              Install from source
            </h3>
            <p className='text-base-content/60 mb-4 text-sm'>
              Prefer to build it yourself? Clone the repository and run the package target:
            </p>
            <code className='bg-neutral text-neutral-content block overflow-x-auto rounded-lg px-4 py-3 font-mono text-sm'>
              git clone {GITHUB} && cd hacker.news && pnpm install && pnpm --filter
              @hackernews/browser package
            </code>
            <p className='text-base-content/50 mt-4 text-sm'>
              Releases:{' '}
              <a
                href={RELEASE_PAGE}
                target='_blank'
                rel='noopener noreferrer'
                className='link link-primary'>
                github.com/hieudoanm/hacker.news/releases ↗
              </a>
            </p>
          </div>
        </div>

        {/* Mobile apps */}
        <div className='mb-12'>
          <div className='mb-5 flex items-center gap-3'>
            <PiDeviceMobile className='text-primary h-6 w-6' />
            <h2 className='text-base-content m-0 text-xl font-bold'>Mobile app</h2>
          </div>
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
            {mobileCells.map((cell) => (
              <DownloadCard key={cell.name} cell={cell} />
            ))}
          </div>
          <div className='bg-base-200 mt-6 rounded-2xl p-6'>
            <h3 className='text-base-content m-0 mb-2 flex items-center gap-2 text-lg'>
              <PiDeviceMobile className='h-5 w-5' />
              Mobile app (Tauri)
            </h3>
            <p className='text-base-content/60 mb-4 text-sm'>
              The Android and iOS builds wrap this site in a Tauri shell. The project lives in{' '}
              <code className='font-mono text-xs'>packages/landing/src-tauri</code>; initialize the
              platform projects once, then run the dev or build targets:
            </p>
            <pre className='bg-neutral text-neutral-content overflow-x-auto rounded-lg px-4 py-3 font-mono text-sm'>
              {`pnpm --filter @hackernews/landing tauri:android:init
pnpm --filter @hackernews/landing tauri:android:dev
pnpm --filter @hackernews/landing tauri:ios:init
pnpm --filter @hackernews/landing tauri:ios:build`}
            </pre>
            <p className='text-base-content/50 mt-4 text-sm'>
              Android needs the Android SDK/NDK; iOS builds require macOS with Xcode. See{' '}
              <code className='font-mono text-xs'>packages/landing/README.md</code> for details.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadsPage;
