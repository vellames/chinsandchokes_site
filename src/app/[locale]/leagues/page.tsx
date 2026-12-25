import type { Metadata } from 'next';
import { Link } from '@/components/atoms/link/link';
import { SectionHeading } from '@/components/molecules/section-heading/section-heading';
import { ChipLinks } from '@/components/molecules/chip-links/chip-links';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { divisionName } from '@/modules/fights';
import { getLeagues, league as leagues } from '@/modules/leagues';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await getT()).leagues.meta, alternates: await pageAlternates(paths.leagues()) };
}

/** Every promotion with the No. 1 of each division. */
export default async function LeaguesPage() {
  const [all, t, locale] = await Promise.all([
    getLeagues(),
    getT().then((messages) => messages.leagues),
    getLocale(),
  ]);
  const [first] = all;
  if (!first) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <EmptyState title={t.empty.title}>{t.empty.text}</EmptyState>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <p className="text-base">
        <Link href={paths.rankings()} className="link">
          {t.ufc}
        </Link>
      </p>
      <h1 className="headline mt-4 text-5xl sm:text-7xl">{t.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        {t.intro(formatDay(first.asOf, locale))}
      </p>
      <div className="mt-8">
        <ChipLinks
          label={t.promotions}
          links={all.map((l) => ({ href: paths.league(l.slug), label: l.shortName }))}
        />
      </div>
      <div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
        {all.map((league) => (
          <section key={league.slug} className="min-w-0">
            <SectionHeading>{league.shortName}</SectionHeading>
            <p className="-mt-3 mb-4 text-muted">
              {t.tested(leagues.accuracy(league), league.test.fights, league.test.since)}
            </p>
            <div className="card">
              <h3
                id={`${league.slug}-leaders`}
                className="kicker px-1 py-2.5 text-sm text-muted sm:px-2"
              >
                {t.leaders(league.shortName)}
              </h3>
              <ul aria-labelledby={`${league.slug}-leaders`}>
                {league.divisions.map(({ name, fighters: [leader] }) => (
                  <li
                    key={name}
                    className="flex items-baseline justify-between gap-4 border-t border-line px-1 py-2.5 sm:px-2"
                  >
                    <span className="text-muted">{divisionName(name, locale)}</span>
                    <span className="text-right font-bold">{leader?.name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-3">
              <Link href={paths.league(league.slug)} className="py-1 link">
                {t.seeAll(league.shortName)}
              </Link>
            </p>
          </section>
        ))}
      </div>
      <section className="mt-16 bg-card p-5 sm:p-7">
        <h2 className="title">{t.how.title}</h2>
        <p className="mt-2 max-w-2xl text-muted">{t.how.who}</p>
        <p className="mt-2 max-w-2xl text-muted">{t.how.missing}</p>
        <p className="mt-4">
          <Link href={paths.elo()} className="link">
            {t.how.link}
          </Link>
        </p>
      </section>
    </div>
  );
}
