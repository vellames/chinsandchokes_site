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
import { FighterNumbers } from '@/components/organisms/fighter-numbers/fighter-numbers';
import { TeamHistory } from '@/components/organisms/team-history/team-history';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import {
  career,
  type FighterProfile,
  getFighter,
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
import { paths, siteUrl } from '@/lib/site';

type Props = PageProps<'/fighters/[slug]'>;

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
  const fights = fighter.fights.length;
  return {
    title: `${fighter.name}: record, stats and every fight`,
    description: `${fighter.name}${record ? ` is ${career.recordLine(record)} as a professional` : ''}. ${fights} ${fights === 1 ? 'fight' : 'fights'} round by round, with the official scorecards and our AI judge.`,
    alternates: { canonical: paths.fighter(fighter.slug) },
  };
}

async function FighterView({ params }: Pick<Props, 'params'>) {
  const fighter = await getFighter((await params).slug);
  if (!fighter) notFound();
  const [articles, links, teams, stays, stretches] = await Promise.all([
    getArticlesMentioning([fighter.name]),
    exploreLinks(fighter),
    getTeamLinks(fighter.team),
    linkTeams(fighter.gyms),
    getTitleStretches(fighter.slug),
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
      <JsonLd data={personData(fighter)} />
      <FighterHeader fighter={fighter} teams={teams}>
        <PageActions
          centered
          main={{
            href: `${paths.compare()}?a=${fighter.slug}`,
            label: 'Compare with another fighter',
          }}
          parts={[
            ...(fighter.rating && career.eloPoints(fighter.fights).length > 1
              ? [{ id: 'elo', label: 'Elo over the years' }]
              : []),
            ...(entries.length > 0 ? [{ id: 'fights', label: 'Every fight' }] : []),
            ...(fighter.fights.length > 0 ? [{ id: 'numbers', label: 'Stats' }] : []),
            ...(fighter.gyms.some((g) => gyms.yearsText(g))
              ? [{ id: 'teams', label: 'Teams' }]
              : []),
            ...(links.length > 0 ? [{ id: 'explore', label: 'Keep exploring' }] : []),
          ]}
        />
      </FighterHeader>
      <FighterCareer fighter={fighter} stretches={stretches} />
      {entries.length > 0 && (
        <section id="fights" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-16 sm:px-6">
          <h2 className="title">Every fight</h2>
          <p className="mt-2 mb-5 max-w-2xl text-muted">
            {fighter.rating &&
              'What each night was worth in our Elo. Open “Why” to see where the points came from. “Before the next” is how the number moved between fights: when a past opponent wins, the fight with them counts for more, and when they lose, for less. '}
            {elsewhere &&
              'Fights in other promotions are here too, but only the UFC, the Contender Series and Road to UFC move our Elo.'}
          </p>
          <CareerFilter
            views={career.views(entries).map(({ key, label, entries: cut }) => ({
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
                          Show {entries.length - shown} older fights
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
          {fighter.rating && (
            <p className="mt-4 max-w-3xl text-sm text-muted">
              The points and the Elo after use only what had happened by that night. Results on the
              same night count too, so once in a while a win costs a few points. No contests and
              disqualifications don&apos;t count. Old tournaments had several fights a night: the
              change for the whole night is on the last one.
            </p>
          )}
        </section>
      )}
      {fighter.fights.length > 0 ? (
        <FighterNumbers fights={fighter.fights} aside={teamHistory} />
      ) : (
        <div className="mx-auto max-w-6xl px-4 pt-16 empty:hidden sm:px-6">{teamHistory}</div>
      )}
      <ExploreLinks title="Keep exploring" links={links} />
      {articles.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <SectionHeading>Stories about {fighter.name}</SectionHeading>
          <ArticleGrid articles={articles} />
        </section>
      )}
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <PhotoCredits fighters={[fighter]} />
      </div>
    </article>
  );
}

/** The matchups, lists and records this fighter is part of. */
async function exploreLinks(fighter: FighterProfile): Promise<ExploreLink[]> {
  const [rankings, { peaks }] = await Promise.all([getRankings(), getRecords()]);
  const near = rating.rivals(rankings, fighter.slug, 2);
  const peak = peaks.findIndex((p) => p.fighter.slug === fighter.slug) + 1;
  const disagreed = fighter.fights.filter(({ fight }) => fight.aiDisagrees).length;
  return [
    ...(near?.around ?? []).map((rival) => ({
      href: paths.matchup(matchups.pairSlug(fighter.slug, rival.fighter.slug)),
      title: `${fighter.name} vs. ${rival.fighter.name}`,
      note: `Who our Elo favors today. ${rival.fighter.name} is our No. ${rival.divisionRank}.`,
      fighters: [fighter, rival.fighter],
    })),
    ...(near
      ? [
          {
            href: paths.ranking(near.table.slug),
            title: `${near.table.name} ranking`,
            note: `All ${near.table.fighters.length} fighters, by our Elo.`,
            fighters: near.table.fighters.slice(0, 3).map((ranked) => ranked.fighter),
          },
        ]
      : []),
    ...(peak > 0
      ? [
          {
            href: paths.records(),
            title: `No. ${peak} on the highest Elo ever`,
            note: 'See the best numbers and the biggest upsets.',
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
            title: 'Where our AI judge disagreed',
            note: `${disagreed} ${disagreed === 1 ? 'decision' : 'decisions'} with a different winner.`,
          },
        ]
      : []),
  ];
}

function personData(fighter: FighterProfile) {
  const { name, nickname, birthDate, country, heightInches, slug } = fighter;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name,
      alternateName: nickname ?? undefined,
      birthDate: birthDate ?? undefined,
      nationality: country ?? undefined,
      height: heightInches ? `${heightInches} in` : undefined,
      jobTitle: 'Mixed martial artist',
      url: new URL(paths.fighter(slug), siteUrl()).toString(),
    },
  };
}

export default function FighterPage({ params }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <FighterView params={params} />
    </Suspense>
  );
}
