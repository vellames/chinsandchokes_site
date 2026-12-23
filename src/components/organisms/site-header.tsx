import Link from "next/link";
import { Suspense } from "react";
import { paths } from "@/lib/site";
import { Logo } from "../atoms/logo";
import { MainNav, NavList, type NavLink } from "./main-nav";

const LINKS: readonly NavLink[] = [
  { href: paths.rankings(), label: "Rankings" },
  { href: paths.fighters(), label: "Fighters" },
  { href: paths.fights(), label: "AI judge" },
  { href: paths.latest(), label: "News", also: ["/category", "/tag"] },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-charcoal/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-10 px-4 pt-2.5 sm:px-6 md:pt-0">
        <Logo className="h-8 w-auto sm:h-10" />
        <nav aria-label="Sections">
          <Suspense fallback={<NavList links={LINKS} />}>
            <MainNav links={LINKS} />
          </Suspense>
        </nav>
        <Link
          href={paths.fighters()}
          aria-label="Find a fighter"
          className="ml-auto hidden size-12 items-center justify-center text-bone hover:text-lime md:flex"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current stroke-2">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5" strokeLinecap="round" />
          </svg>
        </Link>
      </div>
    </header>
  );
}
