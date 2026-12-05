import { describe, expect, it } from 'vitest';
import { DOC_SECTIONS, getDocPages, sectionLabel } from '../docs';

describe('getDocPages', () => {
  const pages = getDocPages();

  it('loads every markdown file under docs/', () => {
    // README + 2 getting-started + 3 guides + 2 concepts
    expect(pages).toHaveLength(8);
  });

  it('orders the README index first and assigns sections', () => {
    expect(pages[0].slug).toBe('');
    expect(pages[0].title).toBe('Documentation');
    expect(pages.map((p) => p.section)).toEqual(
      expect.arrayContaining(['getting-started', 'guides', 'concepts']),
    );
  });

  it('renders html, heading ids, toc entries, and plain text', () => {
    for (const page of pages) {
      expect(page.html).toContain('<');
      expect(page.text.length).toBeGreaterThan(0);
      for (const h of page.toc) {
        expect(h.id).toBeTruthy();
        expect(h.text).toBeTruthy();
        expect(h.level).toBeGreaterThanOrEqual(2);
      }
    }
    const guide = pages.find((p) => p.slug === 'guides/troubleshooting');
    expect(guide?.toc.length).toBeGreaterThan(0);
    expect(guide?.html).toContain('id="');
  });

  it('rewrites relative .md links to doc routes', () => {
    const install = pages.find((p) => p.slug === 'getting-started/installation');
    expect(install?.html).toContain('/docs/guides/how-to-install-manually/');
    expect(install?.html).not.toMatch(/href="[^"]*\.md/);

    const manual = pages.find((p) => p.slug === 'guides/how-to-install-manually');
    expect(manual?.html).toContain('/docs/getting-started/installation/');
  });

  it('converts alert blockquotes into aside elements', () => {
    const manual = pages.find((p) => p.slug === 'guides/how-to-install-manually');
    expect(manual?.html).toContain('<aside');
  });
});

describe('sections', () => {
  it('exposes the three doc sections', () => {
    expect(DOC_SECTIONS.map((s) => s.id)).toEqual(['getting-started', 'guides', 'concepts']);
  });

  it('labels known sections and falls back to the id', () => {
    expect(sectionLabel('guides')).toBe('Guides');
    expect(sectionLabel('unknown')).toBe('unknown');
  });
});
