import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { FighterPhoto } from '@/components/atoms/fighter-photo/fighter-photo';
import { PageActions } from '@/components/molecules/page-actions/page-actions';
import { PhotoCredits } from '@/components/molecules/photo-credits/photo-credits';
import { SectionHeading } from '@/components/molecules/section-heading/section-heading';
import { ArticleGrid } from '@/components/organisms/article-grid/article-grid';
import { type ExploreLink, ExploreLinks } from '@/components/organisms/explore-links/explore-links';
import { FightElo } from '@/components/organisms/fight-elo/fight-elo';
import { FightList } from '@/components/organisms/fight-list/fight-list';
import { FightTeams } from '@/components/molecules/fight-teams/fight-teams';
import { FightStrip } from '@/components/organisms/fight-strip/fight-strip';
import { FightResults } from '@/components/organisms/fight-results/fight-results';
import { FightTotals, GroundTime } from '@/components/organisms/fight-totals/fight-totals';
import { RoundExplorer } from '@/components/organisms/round-explorer/round-explorer';
import { RoundPanel } from '@/components/organisms/round-panel/round-panel';
import { Scorecards } from '@/components/organisms/scorecards/scorecards';
import { ShareBar } from '@/components/organisms/share-bar/share-bar';
import {
  type Fight,
  getFight,
  getFightsHub,
  getRankings,
  getRecords,
  linkTeams,
  matchups,
  scoring,
  story,
} from '@/modules/fights';
import { getArticlesMentioning } from '@/modules/news';
import { formatDay } from '@/lib/dates';
import { paths, siteUrl } from '@/lib/site';

type Props = PageProps<'/fights/[event]/[fight]'>;

const OTHER_FIGHTS = 5;
/** Some fighters list many gyms for one year; the most likely come first. */
const TEAMS = 2;

export async function generateStaticParams() {
  // Prerender the latest card; every other fight renders on its first visit and is then cached.
  const { latest } = await getFightsHub();
  return latest
    ? latest.fights.map((f) => ({ event: f.event.slug, fight: f.slug }))
    : [{ event: 'none', fight: 'none' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { event, fight: slug } = await params;
  const result = await getFight(event, slug);
  if (!result) return {};
  const { fight } = result;
  const title = `${story.matchup(fight)} scorecard, round by round`;
  const description = `${story.headline(fight)}. ${story.dek(fight)} ${fight.event.name}, ${formatDay(fight.event.date)}.`;
  return {
    title,
    description,
    alternates: { canonical: paths.fight(event, slug) },
    openGraph: { type: 'article', title, description },
  };
}

async function FightView({ params }: Pick<Props, 'params'>) {
  const { event, fight: slug } = await params;
  const result = await getFight(event, slug);
  if (!result) notFound();
  const { fight, more } = result;
  // Full names: a short one like "Yan" also matches inside other words.
  const [articles, links, teamsA, teamsB] = await Promise.all([
    getArticlesMentioning([fight.fighters.a.name, fight.fighters.b.name]),
    exploreLinks(fight),
    linkTeams(fight.teams.a.slice(0, TEAMS)),
    linkTeams(fight.teams.b.slice(0, TEAMS)),
  ]);
  const fighters = [
    { fighter: fight.fighters.a, teams: teamsA },
    { fighter: fight.fighters.b, teams: teamsB },
  ];
  const knowsTeams = teamsA.length + teamsB.length > 0;
  const hasCards = fight.ai !== null || fight.scorecards.length > 0;
  const hasStrip = fight.rounds.filter((round) => round.ai?.winner).length > 1;
  const officialTotals = scoring.wentToCards(fight.method) ? story.officialTotals(fight) : null;
  const lesson = story.lesson(fight);
  const disputed = scoring.disputedRounds(fight);
  const initialRound = scoring.decidingRound(fight) ?? disputed.at(-1) ?? fight.endRound;
  const url = new URL(paths.fight(event, slug), siteUrl()).toString();

  return (
    <article>
      <header>
        <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
          <p className="text-sm text-muted">
            <Link href={paths.fightEvent(fight.event.slug)} className="link">
              {fight.event.name}
            </Link>{' '}
            · {fight.weightClass}
            {fight.isTitle && ' title fight'} · {formatDay(fight.event.date)}
          </p>
          <div className="mt-4 grid gap-x-14 gap-y-9 lg:grid-cols-[2fr_1fr]">
            <div className="flex flex-col justify-between gap-9">
              <div>
                <h1 className="headline text-4xl sm:text-6xl">{story.headline(fight)}</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
                  {story.dek(fight)}
                </p>
              </div>
              <FightResults fight={fight} officialTotals={officialTotals} />
            </div>
            <div className="grid max-w-sm grid-cols-2 gap-3 self-start">
              {fighters.map(({ fighter, teams }) => (
                <figure key={fighter.slug}>
                  <div className="overflow-hidden rounded-xl">
                    <FighterPhoto fighter={fighter} sizes="(min-width: 1024px) 180px, 50vw" />
                  </div>
                  <figcaption className="mt-1 font-semibold">
                    <Link
                      href={paths.fighter(fighter.slug)}
                      className="inline-block py-1 underline decoration-mark underline-offset-4 hover:underline"
                    >
                      {fighter.name}
                    </Link>
                    {knowsTeams && <FightTeams teams={teams} />}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="mt-8">
            <PageActions
              main={{ href: rematch(fight), label: 'Who wins if they fight today?' }}
              parts={[
                ...(hasStrip ? [{ id: 'strip', label: 'In one strip' }] : []),
                ...(hasCards ? [{ id: 'scorecards', label: 'Scorecards' }] : []),
                ...(fight.rounds.length > 0 ? [{ id: 'rounds', label: 'Round by round' }] : []),
                ...(fight.elo && (fight.elo.sides.a || fight.elo.sides.b)
                  ? [{ id: 'elo', label: 'Elo points' }]
                  : []),
                { id: 'explore', label: 'Keep exploring' },
              ]}
            />
          </div>
        </div>
      </header>

      {hasStrip && (
        <section id="strip" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
          <h2 className="title">The fight in one strip</h2>
          <p className="mt-2.5 mb-5 max-w-2xl text-muted">
            Each bar leans to the fighter our AI judge gave the round to. Longer means it was more
            sure.
          </p>
          <FightStrip fight={fight} />
        </section>
      )}

      {hasCards && (
        <section id="scorecards" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
          <h2 className="title">
            {scoring.wentToCards(fight.method) ? 'The scorecards' : 'The scorecards when it ended'}
          </h2>
          <p className="mt-2.5 mb-5 max-w-2xl text-muted">{story.cardsNote(fight)}</p>
          <Scorecards fight={fight} />
        </section>
      )}

      {fight.rounds.length > 0 && (
        <section id="rounds" className="scroll-mt-28">
          <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
            <h2 className="title mb-6">Round by round</h2>
            <RoundExplorer
              initial={initialRound}
              rounds={fight.rounds.map((round) => ({
                number: round.number,
                panel: <RoundPanel fight={fight} round={round} />,
              }))}
            />
          </div>
        </section>
      )}

      <section className="mx-auto grid max-w-6xl gap-x-16 gap-y-12 px-4 pt-14 sm:px-6 lg:grid-cols-2">
        {fight.rounds.length > 0 && (
          <div>
            <h2 className="title">The whole fight</h2>
            <FightTotals fight={fight} />
          </div>
        )}
        <div>
          <GroundTime fight={fight} />
          {lesson && (
            <div className="mt-10">
              <h3 className="subtitle">What to watch for next time</h3>
              <p className="mt-3 max-w-xl leading-relaxed">{lesson}</p>
            </div>
          )}
          <div className="mt-10">
            <ShareBar url={url} title={story.headline(fight)} />
          </div>
        </div>
      </section>

      <FightElo fight={fight} />
      <ExploreLinks title="Keep exploring" links={links} />

      {articles.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <SectionHeading>Stories with both fighters</SectionHeading>
          <ArticleGrid articles={articles} />
        </section>
      )}

      {more.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <h2 className="title mb-6">More from {fight.event.name}</h2>
          <FightList fights={more.slice(0, OTHER_FIGHTS)} />
          <Link
            href={paths.fightEvent(fight.event.slug)}
            className="mt-5 inline-block py-2 font-semibold link"
          >
            See the full card
          </Link>
        </section>
      )}

      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <PhotoCredits fighters={fighters.map((f) => f.fighter)} />
      </div>
    </article>
  );
}

const rematch = (fight: Fight) =>
  paths.matchup(matchups.pairSlug(fight.fighters.a.slug, fight.fighters.b.slug));

/** Both careers, a rematch, the division and the records this fight is part of. */
async function exploreLinks(fight: Fight): Promise<ExploreLink[]> {
  const [rankings, { upsets }] = await Promise.all([getRankings(), getRecords()]);
  const { a, b } = fight.fighters;
  const division = rankings?.divisions.find((table) => table.name === fight.weightClass);
  const upset = upsets.findIndex((u) => u.id === fight.id) + 1;
  return [
    {
      href: rematch(fight),
      title: 'If they fought today',
      note: 'Who our Elo favors, and the numbers side by side.',
      fighters: [a, b],
    },
    ...[a, b].map((fighter): ExploreLink => ({
      href: paths.fighter(fighter.slug),
      title: fighter.name,
      note: 'Elo over the years, every fight and stats.',
      fighters: [fighter],
    })),
    ...(division
      ? [
          {
            href: paths.ranking(division.slug),
            title: `${division.name} ranking`,
            note: `All ${division.fighters.length} fighters, by our Elo.`,
          },
        ]
      : []),
    ...(fight.aiDisagrees
      ? [
          {
            href: `${paths.fights()}?${new URLSearchParams({ show: 'disagreed' })}#browse`,
            title: 'More decisions like this one',
            note: 'Every fight where our AI judge had a different winner.',
          },
        ]
      : []),
    ...(upset > 0
      ? [
          {
            href: paths.records(),
            title: `No. ${upset} on the biggest upsets`,
            note: 'See the wins our Elo expected least.',
          },
        ]
      : []),
  ];
}

function FightSkeleton() {
  return (
    <div
      className="mx-auto max-w-6xl animate-pulse px-4 pt-12 sm:px-6"
      aria-busy="true"
      aria-label="Loading"
    >
      <div className="h-4 w-64 bg-card" />
      <div className="mt-5 h-40 w-2/3 bg-fill" />
      <div className="mt-16 h-96 bg-card" />
    </div>
  );
}

export default function FightPage({ params }: Props) {
  return (
    <Suspense fallback={<FightSkeleton />}>
      <FightView params={params} />
    </Suspense>
  );
}
