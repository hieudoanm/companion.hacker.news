import { describe, expect, it } from 'vitest';
import {
  browserExtensionDownloads,
  mobileAppDownloads,
  releaseDownloadUrl,
  releasePageUrl,
} from '../downloads';

describe('release URLs', () => {
  it('builds release download URLs', () => {
    expect(releaseDownloadUrl('extension-browser-hacker-news-v3.crx')).toBe(
      'https://github.com/hieudoanm/companion.hacker.news/releases/latest/download/extension-browser-hacker-news-v3.crx',
    );
  });

  it('exposes the release page URL', () => {
    expect(releasePageUrl).toBe(
      'https://github.com/hieudoanm/companion.hacker.news/releases/latest',
    );
  });
});

describe('browserExtensionDownloads', () => {
  it('covers Chromium, Firefox and Safari', () => {
    expect(browserExtensionDownloads.map((d) => d.platform)).toEqual([
      'Chromium',
      'Firefox',
      'Safari',
    ]);
  });

  it('links every artifact to the GitHub release', () => {
    for (const item of browserExtensionDownloads) {
      for (const link of item.links) {
        expect(link.href).toContain('/releases/latest/download/');
      }
    }
  });
});

describe('mobileAppDownloads', () => {
  it('covers Android and iOS', () => {
    expect(mobileAppDownloads.map((d) => d.platform)).toEqual(['Android', 'iOS']);
  });

  it('links every artifact to the GitHub release', () => {
    for (const item of mobileAppDownloads) {
      for (const link of item.links) {
        expect(link.href).toContain('/releases/latest/download/');
      }
    }
  });
});
