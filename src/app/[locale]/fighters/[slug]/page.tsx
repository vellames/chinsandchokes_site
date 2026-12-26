import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { JsonLd } from '@/components/atoms/json-ld/json-ld';
import { PageActions } from '@/components/molecules/page-actions/page-actions';
import { PhotoCredits } from '@/components/molecules/photo-credits/photo-credits';
import { SectionHeading } from '@/components/molecules/section-heading/section-heading';
import { ArticleGrid } from '@/components/organisms/article-grid/article-grid';
import { CareerFilter } from '@/components/organisms/career-filter/career-filter';
import { CareerList } from '@/components/organisms/career-list/career-list';
import { type ExploreLink, ExploreLinks } from '@/components/organisms/explore-links/explore-links';
import { FighterCareer } from '@/components/organisms/fighter-career/fighter-career';
import { FighterHeader } from '@/components/organisms/fighter-header/fighter-header';
import { FighterMap } from '@/components/organisms/fighter-map/fighter-map';
import { FighterNumbers } from '@/components/organisms/fighter-numbers/fighter-numbers';
import { TeamHistory } from '@/components/organisms/team-history/team-history';
import { FighterSkeleton } from '@/components/templates/poster-skeleton/poster-skeleton';
import {
  career,
  divisionName,
  type FighterProfile,
  getEras,
  getFighter,
  getFighterStyle,
  getFightsHub,
  getRankings,
  getRecords,
  getTeamLinks,
  getTitleStretches,
  gyms,
  linkTeams,
  matchups,
  rating,
} from '@/modules/fights';
import { getArticlesMentioning } from '@/modules/news';
import type { Locale } from '@/core/locale';
import type { Messages } from '@/i18n/messages';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { countryName } from '@/lib/flags';
import { paths, pageUrl } from '@/lib/site';
import { breadcrumbs } from '@/lib/structured-data';

type Props = PageProps<'/[locale]/fighters/[slug]'>;

const RECENT_FIGHTS = 10;
const NO_MOVES = new Map<string, never>();

export async function generateStaticParams() {
  // Prerender the fighters of the latest card; every other page renders on its first visit and is then cached.
  const { latest } = await getFightsHub();
  return latest
    ? latest.fights.flatMap((f) => [{ slug: f.fighters.a.slug }, { slug: f.fighters.b.slug }])
    : [{ slug: 'none' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const fighter = await getFighter((await params).slug);
  if (!fighter) return {};
  const record = career.proRecord(fighter);
  const [t, locale] = [(await getT()).fighter.meta, await getLocale()];
  return {
    title: t.title(fighter.name),
    description: t.description(
      fighter.name,
      record && career.recordLine(record, locale),
      fighter.fights.length,
    ),
    alternates: await pageAlternates(paths.fighter(fighter.slug)),
  };
}

async function FighterView({ params }: Pick<Props, 'params'>) {
  const fighter = await getFighter((await params).slug);
  if (!fighter) notFound();
  const [{ fighter: t, chrome }, locale] = [await getT(), await getLocale()];
  const [articles, links, teams, stays, stretches, style] = await Promise.all([
    getArticlesMentioning([fighter.name]),
    exploreLinks(fighter, t.explore, locale),
    getTeamLinks(fighter.team),
    linkTeams(fighter.gyms),
    getTitleStretches(fighter.slug),
    getFighterStyle(fighter.slug),
  ]);
  const entries = career.timeline(fighter);
  // A few more than the limit isn't worth a click.
  const shown = entries.length > RECENT_FIGHTS + 3 ? RECENT_FIGHTS : entries.length;
  const between = career.movesBetween(fighter.fights);
  const elsewhere = entries.some((entry) => entry.kind === 'bout');
  const teamHistory = (
    <TeamHistory stays={stays} through={entries[0] && Number(entries[0].date.slice(0, 4))} />
  );
  return (
    <article>
      <JsonLd data={personData(fighter, t.jsonLd, locale)} />
      <JsonLd
        data={breadcrumbs(locale, [
          { name: chrome.header.fighters, path: paths.fighters() },
          { name: fighter.name, path: paths.fighter(fighter.slug) },
        ])}
      />
      <FighterHeader fighter={fighter} teams={teams}>
        <PageActions
          centered
          main={{
            href: `${paths.compare()}?a=${fighter.slug}`,
            label: t.compare,
          }}
          parts={[
            ...(fighter.rating && career.eloPoints(fighter.fights).length > 1
              ? [{ id: 'elo', label: t.parts.elo }]
              : []),
            ...(entries.length > 0 ? [{ id: 'fights', label: t.everyFight }] : []),
            ...(fighter.fights.length > 0 ? [{ id: 'numbers', label: t.parts.numbers }] : []),
            ...(fighter.gyms.some((g) => gyms.yearsText(g, locale))
              ? [{ id: 'teams', label: t.parts.teams }]
              : []),
            ...(links.length > 0 ? [{ id: 'explore', label: t.keepExploring }] : []),
          ]}
        />
      </FighterHeader>
      <FighterCareer fighter={fighter} stretches={stretches} />
      {entries.length > 0 && (
        <section id="fights" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-16 sm:px-6">
          <h2 className="title">{t.everyFight}</h2>
          <p className="mt-2 mb-5 max-w-2xl text-muted">
            {[fighter.rating && t.fights.elo, elsewhere && t.fights.elsewhere]
              .filter(Boolean)
              .join(' ')}
          </p>
          <CareerFilter
            views={career.views(entries, locale).map(({ key, label, entries: cut }) => ({
              key,
              label,
              count: cut.length,
              list:
                key === 'all' ? (
                  <>
                    <CareerList
                      entries={entries.slice(0, shown)}
                      between={between}
                      stays={fighter.gyms}
                      name={fighter.shortName}
                    />
                    {entries.length > shown && (
                      <details className="group">
                        <summary className="link mt-3 flex min-h-11 w-fit cursor-pointer list-none items-center group-open:hidden [&::-webkit-details-marker]:hidden">
                          {t.fights.older(entries.length - shown)}
                        </summary>
                        <div className="mt-4">
                          <CareerList
                            entries={entries.slice(shown)}
                            between={between}
                            stays={fighter.gyms}
                            name={fighter.shortName}
                          />
                        </div>
                      </details>
                    )}
                  </>
                ) : (
                  // The moves between fights only add up in the whole career.
                  <CareerList
                    entries={cut}
                    between={NO_MOVES}
                    stays={fighter.gyms}
                    name={fighter.shortName}
                  />
                ),
            }))}
          />
          {fighter.rating && <p className="mt-4 max-w-3xl text-sm text-muted">{t.fights.note}</p>}
        </section>
      )}
      {fighter.fights.length > 0 ? (
        <FighterNumbers
          fights={fighter.fights}
          map={style && <FighterMap fighter={fighter} style={style} />}
          aside={teamHistory}
        />
      ) : (
        <div className="mx-auto max-w-6xl px-4 pt-16 empty:hidden sm:px-6">{teamHistory}</div>
      )}
      <ExploreLinks title={t.keepExploring} links={links} />
      {articles.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <SectionHeading>{t.stories(fighter.name)}</SectionHeading>
          <ArticleGrid articles={articles} />
        </section>
      )}
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <PhotoCredits fighters={[fighter]} />
      </div>
    </article>
  );
}

/** The matchups, lists, eras and records this fighter is part of. */
async function exploreLinks(
  fighter: FighterProfile,
  t: Messages['fighter']['explore'],
  locale: Locale,
): Promise<ExploreLink[]> {
  const [rankings, { peaks }, eras] = await Promise.all([getRankings(), getRecords(), getEras()]);
  const near = rating.rivals(rankings, fighter.slug, 2);
  const peak = peaks.findIndex((p) => p.fighter.slug === fighter.slug) + 1;
  const disagreed = fighter.fights.filter(({ fight }) => fight.aiDisagrees).length;
  return [
    ...(near?.around ?? []).map((rival) => ({
      href: paths.matchup(matchups.pairSlug(fighter.slug, rival.fighter.slug)),
      title: t.rival.title(fighter.name, rival.fighter.name),
      note: t.rival.note(rival.fighter.name, rival.divisionRank),
      fighters: [fighter, rival.fighter],
    })),
    ...(near
      ? [
          {
            href: paths.ranking(near.table.slug),
            title: t.ranking.title(divisionName(near.table.name, locale)),
            note: t.ranking.note(near.table.fighters.length),
            fighters: near.table.fighters.slice(0, 3).map((ranked) => ranked.fighter),
          },
        ]
      : []),
    ...(near && eras.some((division) => division.slug === near.table.slug)
      ? [
          {
            href: paths.era(near.table.slug),
            title: t.eras.title(divisionName(near.table.name, locale)),
            note: t.eras.note,
          },
        ]
      : []),
    ...(peak > 0
      ? [
          {
            href: paths.records(),
            title: t.peak.title(peak),
            note: t.peak.note,
            fighters: [
              ...peaks
                .slice(0, 1)
                .flatMap((p) => (p.fighter.slug === fighter.slug ? [] : [p.fighter])),
              fighter,
            ],
          },
        ]
      : []),
    ...(disagreed > 0
      ? [
          {
            href: `${paths.fights()}?${new URLSearchParams({ fighter: fighter.name, show: 'disagreed' })}#browse`,
            title: t.disagreed.title,
            note: t.disagreed.note(disagreed),
          },
        ]
      : []),
  ];
}

function personData(fighter: FighterProfile, t: Messages['fighter']['jsonLd'], locale: Locale) {
  const { name, nickname, birthDate, country, heightInches, slug } = fighter;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name,
      alternateName: nickname ?? undefined,
      birthDate: birthDate ?? undefined,
      nationality: country ? countryName(country, locale) : undefined,
      height: heightInches ? t.height(heightInches) : undefined,
      jobTitle: t.jobTitle,
      url: pageUrl(locale, paths.fighter(slug)),
    },
  };
}

export default function FighterPage({ params }: Props) {
  return (
    <Suspense fallback={<FighterSkeleton />}>
      <FighterView params={params} />
    </Suspense>
  );
}
