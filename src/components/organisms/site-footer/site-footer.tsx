import Link from 'next/link';
import { paths, site } from '@/lib/site';
import { Logo } from '@/components/atoms/logo/logo';
import { ThemePicker } from '@/components/organisms/theme-picker/theme-picker';

const EXPLORE = [
  { href: paths.rankings(), label: 'Elo rankings' },
  { href: paths.elo(), label: 'How our Elo works' },
  { href: paths.countries(), label: 'Rankings by country' },
  { href: paths.teams(), label: 'Rankings by team' },
  { href: paths.records(), label: 'Best numbers and biggest upsets' },
  { href: paths.numbers(), label: 'How fights end, and our Elo checked' },
  { href: paths.eras(), label: 'Who ruled each division' },
  { href: paths.fighters(), label: 'Every fighter' },
  { href: paths.compare(), label: 'Compare two fighters' },
  { href: paths.fights(), label: 'Fights, round by round' },
  { href: paths.judge(), label: 'How our AI judge works' },
  { href: paths.judges(), label: 'UFC judges by the numbers' },
  { href: paths.latest(), label: 'News and breakdowns' },
];

export function SiteFooter() {
  return (
    <footer data-theme="dark" className="mt-20 bg-charcoal text-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
        <div className="sm:max-md:col-span-2">
          <Logo className="h-10 w-auto" />
          <p className="kicker mt-4">{site.tagline}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{site.description}</p>
          <p className="kicker mt-6 mb-2 text-muted">Theme</p>
          <ThemePicker />
        </div>
        <nav aria-label="Explore">
          <p className="kicker text-muted">Explore</p>
          <ul className="mt-4 space-y-2">
            {EXPLORE.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-sm text-ink hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="kicker text-muted">Follow</p>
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
                RSS feed
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-muted sm:px-6">
          © {site.name}. Photos are credited on each page, and the fighter drawings in{' '}
          <Link href={paths.imageCredits()} className="underline underline-offset-2">
            image credits
          </Link>
          {'. '}Fight data: UFCalendar. Not affiliated with the UFC: our Elo and AI judge are not
          official rankings or scorecards.
        </p>
      </div>
    </footer>
  );
}
