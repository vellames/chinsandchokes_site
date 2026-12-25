import { Suspense } from 'react';
import { Link } from '@/components/atoms/link/link';
import { useT } from '@/i18n/server';
import { paths } from '@/lib/site';
import { Logo } from '@/components/atoms/logo/logo';
import { LocalePicker } from '@/components/organisms/locale-picker/locale-picker';
import { MainNav, NavList, type NavLink } from '@/components/organisms/main-nav/main-nav';
import { ThemeSwitch } from '@/components/organisms/theme-picker/theme-picker';

export function SiteHeader() {
  const t = useT().chrome.header;
  const links: readonly NavLink[] = [
    {
      href: paths.rankings(),
      label: t.rankings,
      also: [paths.leagues(), paths.countries(), paths.teams()],
    },
    { href: paths.fighters(), label: t.fighters },
    { href: paths.compare(), label: t.compare },
    {
      href: paths.fights(),
      label: t.aiJudge,
      also: [paths.judge(), paths.judges(), paths.closest()],
    },
    { href: paths.latest(), label: t.news, also: ['/category', '/tag'] },
    { href: paths.records(), label: t.records, also: [paths.numbers()] },
    { href: paths.eras(), label: t.eras },
  ];
  return (
    <header data-theme="dark" className="sticky top-0 z-40 bg-charcoal text-ink">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 px-4 lg:gap-x-10 pt-2.5 sm:px-6 lg:flex-nowrap lg:pt-0">
        <Logo className="h-8 w-auto sm:h-10" />
        <nav aria-label={t.sections} className="min-w-0 max-lg:order-last max-lg:w-full">
          <Suspense fallback={<NavList links={links} />}>
            <MainNav links={links} />
          </Suspense>
        </nav>
        <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
          <Link
            href={paths.fighters()}
            aria-label={t.findFighter}
            className="flex size-11 items-center justify-center hover:text-lime sm:size-12"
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
          <LocalePicker />
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
