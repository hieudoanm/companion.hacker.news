import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DocsPage, { generateMetadata, generateStaticParams } from '../page';

vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  }),
  useRouter: () => ({ push: vi.fn() }),
}));

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('generateStaticParams', () => {
  it('emits a param set per doc page', () => {
    const params = generateStaticParams();
    expect(params).toContainEqual({ slug: [] });
    expect(params).toContainEqual({ slug: ['guides', 'troubleshooting'] });
  });
});

describe('generateMetadata', () => {
  it('uses the doc title and a canonical docs url', async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: ['guides', 'troubleshooting'] }),
    });
    expect(meta.title).toBeTruthy();
    expect(meta.alternates?.canonical).toBe('/docs/guides/troubleshooting/');
  });

  it('falls back for unknown slugs', async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: ['does', 'not', 'exist'] }),
    });
    expect(meta.title).toBe('Docs');
    expect(meta.alternates?.canonical).toBe('/docs/does/not/exist/');
  });
});

describe('DocsPage', () => {
  it('renders the overview with sidebar, toc, and article', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve([]) }),
    );
    render(await DocsPage({ params: Promise.resolve({}) }));
    expect(screen.getAllByRole('link', { name: 'Documentation' }).length).toBeGreaterThan(0);
    expect(screen.getByRole('navigation', { name: /on this page/i })).toBeInTheDocument();
    expect(screen.getByRole('searchbox', { name: /search docs/i })).toBeInTheDocument();
    expect(document.querySelector('.prose')).not.toBeNull();
  });

  it('renders a guide with prev/next navigation', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve([]) }),
    );
    render(await DocsPage({ params: Promise.resolve({ slug: ['guides', 'troubleshooting'] }) }));
    expect(screen.getByText('Previous')).toBeInTheDocument();
    expect(screen.getByText('Next')).toBeInTheDocument();
    expect(
      document.querySelector('a[href^="/docs/guides/how-to-install-manually"]'),
    ).not.toBeNull();
    expect(document.querySelector('a[href^="/docs/concepts/architecture"]')).not.toBeNull();
  });

  it('calls notFound for unknown slugs', async () => {
    await expect(DocsPage({ params: Promise.resolve({ slug: ['nope'] }) })).rejects.toThrow(
      'NEXT_NOT_FOUND',
    );
  });
});
