import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PiDownloadSimple, PiTerminal } from 'react-icons/pi';
import DownloadsTemplate, { type DownloadCell, type DownloadSection } from '../DownloadsTemplate';

const cell = (name: string, overrides: Partial<DownloadCell> = {}): DownloadCell => ({
  name,
  icon: PiDownloadSimple,
  desc: `${name} description`,
  assets: [{ label: `${name}.zip`, href: `https://example.com/${name}.zip` }],
  ...overrides,
});

const section = (overrides: Partial<DownloadSection> = {}): DownloadSection => ({
  title: 'Section',
  cells: [cell('App')],
  ...overrides,
});

describe('DownloadsTemplate', () => {
  it('renders the title, tagline and release link', () => {
    render(
      <DownloadsTemplate
        title='Get the app'
        tagline='All builds in one place'
        releaseUrl='https://github.com/x/y/releases/latest'
        sections={[section()]}
      />,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Get the app' })).toBeInTheDocument();
    expect(screen.getByText('All builds in one place')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'latest release' })).toHaveAttribute(
      'href',
      'https://github.com/x/y/releases/latest',
    );
  });

  it('wraps content in <main> by default and not when main=false', () => {
    const { container, rerender } = render(<DownloadsTemplate title='T' sections={[section()]} />);
    expect(container.querySelector('main')).not.toBeNull();

    rerender(<DownloadsTemplate title='T' sections={[section()]} main={false} />);
    expect(container.querySelector('main')).toBeNull();
  });

  it('renders section headings with icons and untitled sections without one', () => {
    render(
      <DownloadsTemplate
        title='T'
        sections={[
          section({ title: 'CLI', icon: PiTerminal }),
          section({ title: undefined, cells: [cell('Loose')] }),
        ]}
      />,
    );
    expect(screen.getByRole('heading', { level: 2, name: /CLI/ })).toBeInTheDocument();
    expect(screen.getByText('Loose')).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1);
  });

  it('renders asset buttons, guide links, commands and notes', () => {
    render(
      <DownloadsTemplate
        title='T'
        sections={[
          section({
            cells: [
              cell('Tool', {
                guide: '/docs/install',
                command: 'npm i -g tool',
                assets: [
                  { label: 'mac.zip', href: '/a.zip' },
                  { label: 'linux.zip', href: '/b.zip' },
                ],
              }),
            ],
            note: <p>Extra note</p>,
          }),
        ]}
      />,
    );
    expect(screen.getByRole('link', { name: /mac\.zip/ })).toHaveAttribute('href', '/a.zip');
    expect(screen.getByRole('link', { name: /linux\.zip/ })).toHaveAttribute('href', '/b.zip');
    expect(screen.getByRole('link', { name: /How to install/ })).toHaveAttribute(
      'href',
      '/docs/install',
    );
    expect(screen.getByText('npm i -g tool')).toBeInTheDocument();
    expect(screen.getByText('Extra note')).toBeInTheDocument();
  });

  it('merges platform variants into a dropdown and prefixes duplicate labels', () => {
    render(
      <DownloadsTemplate
        title='T'
        sections={[
          section({
            dropdown: true,
            cells: [
              cell('macOS (Silicon)', {
                desc: 'Apple Silicon',
                assets: [{ label: 'macOS.dmg', href: '/mac-arm.dmg' }],
              }),
              cell('macOS (Intel)', {
                desc: 'Intel',
                assets: [{ label: 'macOS.dmg', href: '/mac-intel.dmg' }],
              }),
              cell('Linux', { assets: [{ label: 'linux.tar.gz', href: '/linux.tgz' }] }),
            ],
          }),
        ]}
      />,
    );

    // Two cards: merged macOS + Linux
    expect(screen.getByText('macOS')).toBeInTheDocument();
    expect(screen.getByText('Linux')).toBeInTheDocument();
    expect(screen.queryByText('macOS (Silicon)')).not.toBeInTheDocument();
    // merged description joins unique descs
    expect(screen.getByText('Apple Silicon · Intel')).toBeInTheDocument();
    // duplicate asset labels get variant prefixes inside the dropdown
    expect(screen.getByText('Silicon macOS.dmg')).toBeInTheDocument();
    expect(screen.getByText('Intel macOS.dmg')).toBeInTheDocument();
    // two Download dropdowns (macOS merged + Linux single)
    expect(screen.getAllByText('Download')).toHaveLength(2);
  });

  it('keeps direct buttons for plain cells inside a dropdown section', () => {
    render(
      <DownloadsTemplate
        title='T'
        sections={[
          section({
            dropdown: true,
            cells: [
              cell('macOS (Silicon)', {
                assets: [{ label: 'arm.dmg', href: '/arm.dmg' }],
              }),
              cell('macOS (Intel)', {
                assets: [{ label: 'intel.dmg', href: '/intel.dmg' }],
              }),
              cell('Browser ext', {
                plain: true,
                assets: [{ label: 'ext.zip', href: '/ext.zip' }],
              }),
            ],
          }),
        ]}
      />,
    );
    // plain cell renders a direct button link, not inside a dropdown list
    const ext = screen.getByRole('link', { name: /ext\.zip/ });
    expect(ext.closest('details')).toBeNull();
    expect(screen.getAllByText('Download')).toHaveLength(1);
  });

  it('skips sections whose cells have no assets', () => {
    render(
      <DownloadsTemplate
        title='T'
        sections={[section({ title: 'Empty', cells: [cell('Void', { assets: [] })] })]}
      />,
    );
    expect(screen.queryByText('Empty')).not.toBeInTheDocument();
    expect(screen.queryByText('Void')).not.toBeInTheDocument();
  });

  it('renders children and panels with body, command and raw content', () => {
    render(
      <DownloadsTemplate
        title='T'
        sections={[section()]}
        panels={[
          {
            icon: PiTerminal,
            title: 'Install script',
            body: <p>Run this</p>,
            command: 'curl -fsSL x | sh',
          },
          { title: 'Warning', content: <p>Custom panel body</p> },
        ]}>
        <div>extra child</div>
      </DownloadsTemplate>,
    );
    expect(screen.getByText('extra child')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Install script' })).toBeInTheDocument();
    expect(screen.getByText('Run this')).toBeInTheDocument();
    expect(screen.getByText('curl -fsSL x | sh')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Warning' })).toBeInTheDocument();
    expect(screen.getByText('Custom panel body')).toBeInTheDocument();
  });

  it('closes open dropdowns when clicking outside (DetailsAutoClose)', () => {
    render(
      <DownloadsTemplate
        title='T'
        sections={[
          section({
            dropdown: true,
            cells: [
              cell('macOS (Silicon)', { assets: [{ label: 'a.dmg', href: '/a' }] }),
              cell('macOS (Intel)', { assets: [{ label: 'b.dmg', href: '/b' }] }),
            ],
          }),
        ]}
      />,
    );
    const details = document.querySelector('details')!;
    details.setAttribute('open', '');
    fireEvent.click(document.body);
    expect(details.hasAttribute('open')).toBe(false);
  });
});
