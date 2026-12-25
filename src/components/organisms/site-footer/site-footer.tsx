import { Link } from '@/components/atoms/link/link';
import { rich } from '@/i18n/rich';
import { useT } from '@/i18n/server';
import { paths, site } from '@/lib/site';
import { Logo } from '@/components/atoms/logo/logo';
import { ThemePicker } from '@/components/organisms/theme-picker/theme-picker';

const EXPLORE = [
  { href: paths.rankings(), label: 'rankings' },
  { href: paths.leagues(), label: 'leagues' },
  { href: paths.elo(), label: 'elo' },
  { href: paths.countries(), label: 'countries' },
  { href: paths.teams(), label: 'teams' },
  { href: paths.records(), label: 'records' },
  { href: paths.numbers(), label: 'numbers' },
  { href: paths.eras(), label: 'eras' },
  { href: paths.timeMachine(), label: 'timeMachine' },
  { href: paths.fighters(), label: 'fighters' },
  { href: paths.compare(), label: 'compare' },
  { href: paths.path(), label: 'path' },
  { href: paths.fights(), label: 'fights' },
  { href: paths.closest(), label: 'closest' },
  { href: paths.judge(), label: 'judge' },
  { href: paths.judges(), label: 'judges' },
  { href: paths.daily(), label: 'daily' },
  { href: paths.latest(), label: 'news' },
] as const;

export function SiteFooter() {
  const { tagline, description, footer: t } = useT().chrome;
  return (
    <footer data-theme="dark" className="mt-20 bg-charcoal text-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
        <div className="sm:max-md:col-span-2">
          <Logo className="h-10 w-auto" />
          <p className="kicker mt-4">{tagline}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{description}</p>
          <p className="kicker mt-6 mb-2 text-muted">{t.theme}</p>
          <ThemePicker />
        </div>
        <nav aria-label={t.explore}>
          <p className="kicker text-muted">{t.explore}</p>
          <ul className="mt-4 space-y-2">
            {EXPLORE.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-sm text-ink hover:underline">
                  {t.links[label]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="kicker text-muted">{t.follow}</p>
          <ul className="mt-4 space-y-2">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink hover:underline"
                >
                  {s.label} <span className="text-muted">@chinsandchokes</span>
                </a>
              </li>
            ))}
            <li>
              <Link href={paths.feed()} className="text-sm text-ink hover:underline">
                {t.rss}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-muted sm:px-6">
          {rich(t.legal(site.name), {
            credits: (words) => (
              <Link href={paths.imageCredits()} className="underline underline-offset-2">
                {words}
              </Link>
            ),
          })}
        </p>
      </div>
    </footer>
  );
}
