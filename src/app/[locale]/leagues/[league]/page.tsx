import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Link } from '@/components/atoms/link/link';
import { ChipLinks } from '@/components/molecules/chip-links/chip-links';
import { LeagueTable } from '@/components/organisms/league-table/league-table';
import { LeagueSkeleton } from '@/components/templates/record-skeleton/record-skeleton';
import { divisionName } from '@/modules/fights';
import { getLeagues, league as leagues } from '@/modules/leagues';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

type Props = PageProps<'/[locale]/leagues/[league]'>;

export async function generateStaticParams() {
  const slugs = (await getLeagues()).map(({ slug }) => ({ league: slug }));
  return slugs.length > 0 ? slugs : [{ league: 'none' }];
}

async function load(params: Props['params']) {
  const { league: slug } = await params;
  const all = await getLeagues();
  const league = all.find((l) => l.slug === slug);
  return league ? { all, league } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { shortName, slug, divisions } = found.league;
  const t = (await getT()).leagues.league;
  return {
    title: t.metaTitle(shortName),
    description: t.metaDescription(shortName, divisions.length),
    alternates: await pageAlternates(paths.league(slug)),
  };
}

async function LeagueView({ params }: Pick<Props, 'params'>) {
  const found = await load(params);
  if (!found) notFound();
  const { all, league } = found;
  const { leagues: t } = await getT();
  const locale = await getLocale();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <p className="text-base">
        <Link href={paths.leagues()} className="link">
          {t.league.all}
        </Link>
      </p>
      <h1 className="headline mt-4 text-5xl sm:text-7xl">{t.league.title(league.shortName)}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        {t.league.intro(league.shortName, formatDay(league.asOf, locale))}{' '}
        {t.tested(leagues.accuracy(league), league.test.fights, league.test.since)}
      </p>
      <div className="mt-8">
        <ChipLinks
          label={t.promotions}
          links={all.map((l) => ({ href: paths.league(l.slug), label: l.shortName }))}
          current={paths.league(league.slug)}
        />
      </div>
      <p className="mt-10 max-w-2xl border-l-4 border-ink pl-4">
        {t.league.margin(leagues.usualMargin(league))}
      </p>
      <div className="mt-10 grid gap-x-12 gap-y-14 md:grid-cols-2">
        {league.divisions.map(({ name, fighters }) => (
          <section key={name} className="min-w-0">
            <h2 className="headline mb-3 text-3xl">{divisionName(name, locale)}</h2>
            <LeagueTable fighters={fighters} />
          </section>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-sm text-muted">{t.league.note}</p>
    </div>
  );
}

export default function LeaguePage({ params }: Props) {
  return (
    <Suspense fallback={<LeagueSkeleton />}>
      <LeagueView params={params} />
    </Suspense>
  );
}
