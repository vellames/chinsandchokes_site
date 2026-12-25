import { render, screen, within } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SiteHeader } from './site-header';

vi.mock('next/navigation', () => ({ usePathname: vi.fn() }));

const sections = () => within(screen.getByRole('navigation', { name: 'Sections' }));
const open = () =>
  sections()
    .queryAllByRole('link', { current: 'page' })
    .map((a) => a.textContent);

describe('SiteHeader', () => {
  beforeEach(() => {
    vi.mocked(usePathname).mockReturnValue('/');
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('links the logo to the home page', () => {
    render(<SiteHeader />);

    const logo = screen.getByRole('img', { name: 'Chins & Chokes' });
    expect(logo.closest('a')).toHaveAttribute('href', '/');
  });

  it('links to the sections', () => {
    render(<SiteHeader />);

    expect(
      sections()
        .getAllByRole('link')
        .map((a) => [a.textContent, a.getAttribute('href')]),
    ).toEqual([
      ['Rankings', '/rankings'],
      ['Fighters', '/fighters'],
      ['Compare', '/compare'],
      ['AI judge', '/fights'],
      ['News', '/news'],
      ['Records', '/records'],
      ['Eras', '/eras'],
    ]);
  });

  it.each([
    ['/', []],
    ['/rankings/lightweight', ['Rankings']],
    ['/countries/brazil', ['Rankings']],
    ['/teams', ['Rankings']],
    ['/fighters/ana-alves', ['Fighters']],
    ['/compare/ana-alves-vs-bia-braga', ['Compare']],
    ['/fights/ufc-1/fight-1', ['AI judge']],
    ['/ai-judge', ['AI judge']],
    ['/judges/ann-abel', ['AI judge']],
    ['/closest-fights', ['AI judge']],
    ['/rankings/time-machine', ['Rankings']],
    ['/news/gane-keeps-belt', ['News']],
    ['/category/fight-iq', ['News']],
    ['/tag/ufc-334', ['News']],
    ['/records', ['Records']],
    ['/numbers', ['Records']],
  ])('on %s marks %j as the open section', (pathname, marked) => {
    vi.mocked(usePathname).mockReturnValue(pathname);

    render(<SiteHeader />);

    expect(open()).toEqual(marked);
  });

  it('shows the sections with none marked while the address is not known', () => {
    const pending = new Promise<string>(() => {});
    vi.mocked(usePathname).mockImplementation(() => {
      // What a hook does while its data is not ready: React shows the Suspense fallback.
      throw pending;
    });

    render(<SiteHeader />);

    expect(sections().getAllByRole('link')).toHaveLength(7);
    expect(open()).toEqual([]);
  });

  it('has a shortcut to find a fighter', () => {
    render(<SiteHeader />);

    expect(screen.getByRole('link', { name: 'Find a fighter' })).toHaveAttribute(
      'href',
      '/fighters',
    );
  });

  it('lets the reader switch between light and dark', () => {
    render(<SiteHeader />);

    const themes = within(screen.getByRole('group', { name: 'Theme' }));
    expect(themes.getByRole('button', { name: 'Light theme' })).toBeInTheDocument();
    expect(themes.getByRole('button', { name: 'Dark theme' })).toBeInTheDocument();
  });

  it('stays dark in both themes', () => {
    render(<SiteHeader />);

    expect(screen.getByRole('banner')).toHaveAttribute('data-theme', 'dark');
  });
});
