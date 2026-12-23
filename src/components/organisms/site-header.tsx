import Link from "next/link";
import { Suspense } from "react";
import { paths } from "@/lib/site";
import { Logo } from "../atoms/logo";
import { MainNav, NavList, type NavLink } from "./main-nav";
import { ThemeSwitch } from "./theme-picker";

const LINKS: readonly NavLink[] = [
  { href: paths.rankings(), label: "Rankings" },
  { href: paths.fighters(), label: "Fighters" },
  { href: paths.fights(), label: "AI judge" },
  { href: paths.latest(), label: "News", also: ["/category", "/tag"] },
];

export function SiteHeader() {
  return (
    <header data-theme="dark" className="sticky top-0 z-40 bg-charcoal text-ink">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 px-4 pt-2.5 sm:px-6 md:flex-nowrap md:pt-0 lg:gap-x-10">
        <Logo className="h-8 w-auto sm:h-10" />
        <nav aria-label="Sections" className="max-md:order-last max-md:w-full">
          <Suspense fallback={<NavList links={LINKS} />}>
            <MainNav links={LINKS} />
          </Suspense>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link href={paths.fighters()} aria-label="Find a fighter" className="hidden size-12 items-center justify-center hover:text-lime md:flex">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current stroke-2">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 5 5" strokeLinecap="round" />
            </svg>
          </Link>
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
