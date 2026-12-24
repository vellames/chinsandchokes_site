import Link from 'next/link';
import { Suspense } from 'react';
import { paths } from '@/lib/site';
import { Logo } from '@/components/atoms/logo/logo';
import { MainNav, NavList, type NavLink } from '@/components/organisms/main-nav/main-nav';
import { ThemeSwitch } from '@/components/organisms/theme-picker/theme-picker';

const LINKS: readonly NavLink[] = [
  { href: paths.rankings(), label: 'Rankings', also: [paths.countries(), paths.teams()] },
  { href: paths.fighters(), label: 'Fighters' },
  { href: paths.compare(), label: 'Compare' },
  { href: paths.fights(), label: 'AI judge', also: [paths.judge(), paths.judges()] },
  { href: paths.latest(), label: 'News', also: ['/category', '/tag'] },
  { href: paths.records(), label: 'Records', also: [paths.numbers()] },
  { href: paths.eras(), label: 'Eras' },
];

export function SiteHeader() {
  return (
    <header data-theme="dark" className="sticky top-0 z-40 bg-charcoal text-ink">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 px-4 pt-2.5 sm:px-6 lg:flex-nowrap lg:pt-0">
        <Logo className="h-8 w-auto sm:h-10" />
        <nav aria-label="Sections" className="max-lg:order-last max-lg:w-full">
          <Suspense fallback={<NavList links={LINKS} />}>
            <MainNav links={LINKS} />
          </Suspense>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link
            href={paths.fighters()}
            aria-label="Find a fighter"
            className="flex size-12 items-center justify-center hover:text-lime"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-6 fill-none stroke-current stroke-2"
            >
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
