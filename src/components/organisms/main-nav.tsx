"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavLink {
  readonly href: string;
  readonly label: string;
  /** Other addresses that belong to the same section. */
  readonly also?: readonly string[];
}

const LINK = "flex min-h-12 items-center border-b-2 font-semibold hover:text-lime";

/** The sections, with the open one marked. */
export function MainNav({ links }: { links: readonly NavLink[] }) {
  const pathname = usePathname();
  const inside = (base: string) => pathname === base || pathname.startsWith(`${base}/`);
  return <NavList links={links} current={(link) => [link.href, ...(link.also ?? [])].some(inside)} />;
}

/** Also the fallback while the address isn't known. */
export function NavList({ links, current }: { links: readonly NavLink[]; current?: (link: NavLink) => boolean }) {
  return (
    <ul className="flex gap-x-5 text-[0.95rem] sm:gap-x-7 sm:text-base">
      {links.map((link) => {
        const on = current?.(link) ?? false;
        return (
          <li key={link.href} className="shrink-0">
            <Link href={link.href} aria-current={on ? "page" : undefined} className={`${LINK} ${on ? "border-lime text-lime" : "border-transparent text-bone"}`}>
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
