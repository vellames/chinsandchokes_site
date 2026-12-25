import { render, screen } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MainNav, NavList, type NavLink } from './main-nav';

vi.mock('next/navigation', () => ({ usePathname: vi.fn() }));

const LINKS: readonly NavLink[] = [
  { href: '/rankings', label: 'Rankings', also: ['/countries'] },
  { href: '/fighters', label: 'Fighters' },
];

const open = () => screen.queryAllByRole('link', { current: 'page' }).map((a) => a.textContent);

describe('MainNav', () => {
  beforeEach(() => {
    vi.mocked(usePathname).mockReturnValue('/');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('links to every section', () => {
    render(<MainNav links={LINKS} />);

    expect(screen.getByRole('link', { name: 'Rankings' })).toHaveAttribute('href', '/rankings');
    expect(screen.getByRole('link', { name: 'Fighters' })).toHaveAttribute('href', '/fighters');
  });

  it('marks no section on a page outside all of them', () => {
    render(<MainNav links={LINKS} />);

    expect(open()).toEqual([]);
  });

  it.each([
    ['the section itself', '/fighters', 'Fighters'],
    ['a page inside the section', '/fighters/ana-alves', 'Fighters'],
    ['the section in another language', '/pt/fighters', 'Fighters'],
    ['another address of the section', '/countries', 'Rankings'],
    ['a page inside another address of the section', '/countries/brazil', 'Rankings'],
  ])('marks the open section on %s', (_, pathname, label) => {
    vi.mocked(usePathname).mockReturnValue(pathname);

    render(<MainNav links={LINKS} />);

    expect(open()).toEqual([label]);
    expect(screen.getByRole('link', { name: label })).toHaveClass('border-lime');
  });

  it('does not take an address that only starts with the same letters for the section', () => {
    vi.mocked(usePathname).mockReturnValue('/fighters-of-the-year');

    render(<MainNav links={LINKS} />);

    expect(open()).toEqual([]);
    expect(screen.getByRole('link', { name: 'Fighters' })).not.toHaveClass('border-lime');
  });

  it('scrolls the open section to the middle of the menu', () => {
    vi.mocked(usePathname).mockReturnValue('/fighters');
    vi.spyOn(HTMLElement.prototype, 'offsetLeft', 'get').mockReturnValue(300);
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(100);
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(200);

    render(<MainNav links={LINKS} />);

    expect(screen.getByRole('list').scrollLeft).toBe(250);
  });

  it('leaves the menu where it is when no section is open', () => {
    vi.spyOn(HTMLElement.prototype, 'offsetLeft', 'get').mockReturnValue(300);

    render(<MainNav links={LINKS} />);

    expect(screen.getByRole('list').scrollLeft).toBe(0);
  });
});

describe('NavList', () => {
  it('marks nothing while the address is not known', () => {
    render(<NavList links={LINKS} />);

    expect(screen.getAllByRole('link')).toHaveLength(2);
    expect(open()).toEqual([]);
  });

  it('marks the links the caller says are open', () => {
    render(<NavList links={LINKS} current={(link) => link.label === 'Rankings'} />);

    expect(open()).toEqual(['Rankings']);
  });
});
