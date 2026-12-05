import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DownloadsPage from '../page';

describe('DownloadsPage', () => {
  it('renders two sections: Browser extension and Mobile app', () => {
    render(<DownloadsPage />);
    expect(screen.getByRole('heading', { name: /^downloads$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /browser extension/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^mobile app$/i })).toBeInTheDocument();
  });

  it('renders download cards for Chromium, Firefox, Android, and iOS', () => {
    render(<DownloadsPage />);
    expect(screen.getByText('Chromium')).toBeInTheDocument();
    expect(screen.getByText('Firefox')).toBeInTheDocument();
    expect(screen.getByText('Android')).toBeInTheDocument();
    expect(screen.getByText('iOS')).toBeInTheDocument();
    expect(screen.getByText(/install from source/i)).toBeInTheDocument();
  });

  it('links artifacts to GitHub releases', () => {
    render(<DownloadsPage />);
    const crx = screen.getByRole('link', { name: /chrome \(\.crx\)/i });
    expect(crx).toHaveAttribute(
      'href',
      'https://github.com/hieudoanm/companion.hacker.news/releases/latest/download/extension-browser-hacker-news-v3.crx',
    );
    const xpi = screen.getByRole('link', { name: /firefox \(\.xpi\)/i });
    expect(xpi).toHaveAttribute(
      'href',
      'https://github.com/hieudoanm/companion.hacker.news/releases/latest/download/extension-browser-hacker-news-v3.xpi',
    );
    const apk = screen.getByRole('link', { name: /android \(\.apk\)/i });
    expect(apk).toHaveAttribute(
      'href',
      'https://github.com/hieudoanm/companion.hacker.news/releases/latest/download/hacker-news-android.apk',
    );
    const ios = screen.getByRole('link', { name: /ios \(\.zip\)/i });
    expect(ios).toHaveAttribute(
      'href',
      'https://github.com/hieudoanm/companion.hacker.news/releases/latest/download/hacker-news-ios.zip',
    );
  });
});
