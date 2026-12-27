import type { Metadata } from 'next';
import type { FC } from 'react';
import type { IconType } from 'react-icons';
import {
  PiAndroidLogo,
  PiAppleLogo,
  PiBrowser,
  PiGoogleChromeLogo,
  PiDeviceMobile,
  PiTerminal,
} from 'react-icons/pi';
import { FaFirefox, FaSafari } from 'react-icons/fa';

import DownloadsTemplate from '@/components/templates/DownloadsTemplate';
import type { DownloadCell } from '@/components/templates/DownloadsTemplate';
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
  Chromium: PiGoogleChromeLogo,
  Firefox: FaFirefox,
  Safari: FaSafari,
  Android: PiAndroidLogo,
  iOS: PiAppleLogo,
};

const toCell = (item: DownloadItem): DownloadCell => ({
  name: item.platform,
  icon: ICONS[item.platform] ?? PiBrowser,
  desc: item.description,
  assets: item.links,
});

const DownloadsPage: FC = () => {
  const browserCells = browserExtensionDownloads.map(toCell);
  const mobileCells = mobileAppDownloads.map(toCell);

  return (
    <DownloadsTemplate
      main={false}
      title='Downloads'
      tagline='Browser extensions and mobile apps are attached to the latest GitHub release.'
      releaseUrl={RELEASE_PAGE}
      sections={[
        {
          icon: PiDeviceMobile,
          title: 'Mobile',
          cells: mobileCells,
          note: (
            <div className='bg-base-200 mt-6 rounded-2xl p-6'>
              <h3 className='text-base-content m-0 mb-2 flex items-center gap-2 text-lg'>
                <PiDeviceMobile className='h-5 w-5' />
                Mobile app (Tauri)
              </h3>
              <p className='text-base-content/60 mb-4 text-sm'>
                The Android and iOS builds wrap this site in a Tauri shell. The project lives in{' '}
                <code className='font-mono text-xs'>packages/apps/mobile/tauri</code>; initialize
                the platform projects once, then run the dev or build targets:
              </p>
              <pre className='bg-neutral text-neutral-content overflow-x-auto rounded-lg px-4 py-3 font-mono text-sm'>
                {`pnpm --filter @hacker.news.companion/mobile tauri:android:init
pnpm --filter @hacker.news.companion/mobile tauri:android:dev
pnpm --filter @hacker.news.companion/mobile tauri:ios:init
pnpm --filter @hacker.news.companion/mobile tauri:ios:build`}
              </pre>
              <p className='text-base-content/50 mt-4 text-sm'>
                Android needs the Android SDK/NDK; iOS builds require macOS with Xcode. See{' '}
                <code className='font-mono text-xs'>packages/apps/mobile/tauri/AGENTS.md</code> for
                details.
              </p>
            </div>
          ),
        },
        {
          icon: PiBrowser,
          title: 'Browsers Extensions',
          cells: browserCells,
          dropdown: true,
          note: (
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
                @hacker.news.companion/browser package
              </code>
              <p className='text-base-content/50 mt-4 text-sm'>
                Releases:{' '}
                <a
                  href={RELEASE_PAGE}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='link link-primary'>
                  github.com/hieudoanm/companion.hacker.news/releases ↗
                </a>
              </p>
            </div>
          ),
        },
      ]}
    />
  );
};

export default DownloadsPage;
