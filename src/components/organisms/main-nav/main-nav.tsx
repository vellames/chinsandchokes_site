'use client';

import { usePathname } from 'next/navigation';
import { type Ref, useEffect, useRef } from 'react';
import { Link } from '@/components/atoms/link/link';
import { splitLocalePath } from '@/core/locale';

export interface NavLink {
  readonly href: string;
  readonly label: string;
  /** Other addresses that belong to the same section. */
  readonly also?: readonly string[];
}

const LINK =
  'kicker flex min-h-14 items-center border-b-[3px] text-base -outline-offset-2 hover:text-lime';

/** The sections, with the open one marked. */
export function MainNav({ links }: { links: readonly NavLink[] }) {
  const pathname = splitLocalePath(usePathname()).path;
  const inside = (base: string) => pathname === base || pathname.startsWith(`${base}/`);
  const list = useRef<HTMLUListElement>(null);
  // On a phone the menu scrolls sideways: bring the open section into view.
  useEffect(() => {
    const open = list.current?.querySelector<HTMLElement>('[aria-current]');
    if (list.current && open)
      list.current.scrollLeft = open.offsetLeft - (list.current.clientWidth - open.offsetWidth) / 2;
  }, [pathname]);
  return (
    <NavList
      ref={list}
      links={links}
      current={(link) => [link.href, ...(link.also ?? [])].some(inside)}
    />
  );
}

/** Also the fallback while the address isn't known. */
export function NavList({
  links,
  current,
  ref,
}: {
  links: readonly NavLink[];
  current?: (link: NavLink) => boolean;
  ref?: Ref<HTMLUListElement>;
}) {
  return (
    <ul
      ref={ref}
      className="relative -mx-4 flex gap-x-5 overflow-x-auto px-4 max-sm:pr-16 [scrollbar-width:none] max-sm:mask-r-from-85% sm:mx-0 sm:gap-x-7 sm:px-0"
    >
      {links.map((link) => {
        const on = current?.(link) ?? false;
        return (
          <li key={link.href} className="shrink-0">
            <Link
              href={link.href}
              aria-current={on ? 'page' : undefined}
              className={`${LINK} ${on ? 'border-lime text-lime' : 'border-transparent'}`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
