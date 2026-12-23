import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { FighterThumb, FightThumbs } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ArticleCard } from '@/components/molecules/article-card/article-card';
import { FighterSearch } from '@/components/molecules/fighter-search/fighter-search';
import { DivisionPicker } from '@/components/organisms/division-picker/division-picker';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { FightList } from '@/components/organisms/fight-list/fight-list';
import { LeadStory } from '@/components/organisms/lead-story/lead-story';
import { RankingList } from '@/components/organisms/ranking-list/ranking-list';
import { Scorecards } from '@/components/organisms/scorecards/scorecards';
import {
  type FightsHome,
  getFightsHome,
  headlines,
  rating,
  type Rankings,
  story,
} from '@/modules/fights';
import { getHome } from '@/modules/news';
import { formatDay } from '@/lib/dates';
import { paths, site } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: paths.home() } };

const STORIES = 4;
const DIVISION_TOP = 5;
const FIRST_DIVISION = 'lightweight';

const WRAP = 'mx-auto max-w-6xl px-4 sm:px-6';

/** Elo and the AI judge first, the news after them. Every headline is written from the latest import. */
export default async function HomePage() {
  const [{ lead, latest }, fights] = await Promise.all([getHome(), getFightsHome()]);
  const stories = [...(lead ? [lead] : []), ...latest];
  const { leaders, rankings, moves, disagreement, peaks } = fights;

  if (!lead && !leaders && !disagreement) {
    return (
      <div className={`${WRAP} py-16`}>
        <EmptyState title="First stories are on the way">{site.description}</EmptyState>
      </div>
    );
  }
  // Before the first ratings import there is no number to open with, so the top story does.
  const news = leaders ? stories.slice(0, STORIES) : stories.slice(1, STORIES + 1);
  return (
    <>
      {leaders ? (
        <Hero leaders={leaders} names={rating.rankedNames(fights.rankings)} />
      ) : (
        lead && <LeadStory article={lead} />
      )}
      {moves && <Moves moves={moves} />}
      {disagreement && <Judge disagreement={disagreement} />}
      {rankings && <Divisions rankings={rankings} peaks={peaks} />}
      {news.length > 0 && (
        <section>
          <div className={`${WRAP} pt-14`}>
            <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 className="title">News and breakdowns</h2>
              <More href={paths.latest()}>All stories</More>
            </div>
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {news.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function More({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="link inline-flex min-h-11 items-center">
      {children}
    </Link>
  );
}

function Hero({
  leaders: { fighters, listed },
  names,
}: {
  leaders: NonNullable<FightsHome['leaders']>;
  names: readonly string[];
}) {
  return (
    <section
      className={`${WRAP} grid items-center gap-x-12 gap-y-9 pt-8 sm:pt-12 lg:grid-cols-[1fr_1.05fr]`}
    >
      <div>
        <h1 className="headline text-4xl text-balance sm:text-6xl">
          Who&apos;s the best fighter in the UFC?
        </h1>
        <p className="mt-4 max-w-[46ch] text-lg text-muted">
          Every fighter gets one number, our Elo. Win and it goes up. Beat someone strong and it
          goes up more. No votes, only results.
        </p>
        <FighterSearch id="home-search" className="mt-6 max-w-md" suggestions={names} />
        <div className="mt-1 flex flex-wrap gap-x-6">
          <More href={`${paths.rankings()}#how`}>How the number works</More>
          <More href={paths.compare()}>Compare two fighters</More>
        </div>
      </div>
      <div className="min-w-0">
        <div className="card">
          <div className="flex items-baseline justify-between gap-4 px-4 py-3">
            <h2 className="subtitle">Best right now, at any weight</h2>
            <span className="shrink-0 text-sm text-muted">Our Elo</span>
          </div>
          <ol>
            {fighters.map(({ fighter, division, elo, official }, i) => (
              <li key={fighter.slug} className="border-t border-line">
                <Link
                  href={paths.fighter(fighter.slug)}
                  className="group flex min-h-16 items-center gap-3 px-4 py-2.5 -outline-offset-2 hover:bg-fill"
                >
                  <span className="w-5 text-right text-muted tabular-nums">{i + 1}</span>
                  <FighterThumb fighter={fighter} />
                  <span className="min-w-0 grow">
                    <span className="block font-semibold group-hover:underline">
                      {fighter.name}
                    </span>
                    <span className="block text-sm text-muted">
                      {division}
                      {official.some((o) => o.rank === 0 && o.division === division) && ' champion'}
                    </span>
                  </span>
                  <span className="text-lg font-bold tabular-nums">{elo}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <More href={paths.ranking('pound-for-pound')}>See the top {listed}, pound for pound</More>
      </div>
    </section>
  );
}

function Moves({ moves: { event, card, top } }: { moves: NonNullable<FightsHome['moves']> }) {
  const headline = headlines.eventHeadline(card);
  return (
    <section className={`${WRAP} pt-14`}>
      <h2 className="title">What changed at {event.name}</h2>
      <p className="mt-1 mb-5 max-w-[66ch] text-muted">
        {headline && `${headline}. `}Points each fighter won or lost on {formatDay(event.date)}, and
        the new number.
      </p>
      <FightList fights={top} showJudge={false} />
      <More href={paths.fightEvent(event.slug)}>See all {event.fightCount} fights</More>
    </section>
  );
}

function Judge({
  disagreement: { feature, more },
}: {
  disagreement: NonNullable<FightsHome['disagreement']>;
}) {
  const text = headlines.disagreementText(feature);
  return (
    <section className={`${WRAP} pt-14`}>
      <h2 className="title">Where our AI judge disagreed</h2>
      <p className="mt-1 mb-5 max-w-[66ch] text-muted">
        Recent decisions where it had a different winner from the official judges.
      </p>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="subtitle">
          {headlines.disagreementHeadline(feature) ?? story.headline(feature)}
        </h3>
        <p className="text-sm text-muted">
          {feature.event.name}, {formatDay(feature.event.date)}
        </p>
      </div>
      <Scorecards fight={feature} />
      {text && <p className="mt-5 max-w-[75ch] border-l-4 border-lime pl-4">{text}</p>}
      <More href={paths.fight(feature.event.slug, feature.slug)}>
        See this fight round by round
      </More>
      {more.length > 0 && (
        <>
          <h3 className="subtitle mt-7 mb-3">It also disagreed here</h3>
          <ul className="card">
            {more.map((fight) => (
              <li key={fight.id} className="-mb-px border-b border-line">
                <Link
                  href={paths.fight(fight.event.slug, fight.slug)}
                  className="group flex items-center gap-3 px-4 py-3 -outline-offset-2 hover:bg-fill"
                >
                  <FightThumbs fighters={[fight.fighters.a, fight.fighters.b]} />
                  <span className="min-w-0">
                    <span className="block font-semibold group-hover:underline">
                      {story.matchup(fight)}
                    </span>
                    <span className="block text-sm text-muted">
                      Official: {story.resultLine(fight)}. Our AI judge: {story.aiLine(fight)}.
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
      <More href={paths.fights()}>Every fight, round by round</More>
    </section>
  );
}

function Divisions({ rankings, peaks }: { rankings: Rankings; peaks: FightsHome['peaks'] }) {
  return (
    <section className={`${WRAP} grid gap-x-8 gap-y-14 pt-14 lg:grid-cols-[1.9fr_1fr]`}>
      <div>
        <h2 className="title">Who&apos;s best at each weight</h2>
        <p className="mt-1 mb-5 text-muted">
          Our order, with each fighter&apos;s place in the UFC&apos;s own ranking
          {rankings.officialAsOf && ` of ${formatDay(rankings.officialAsOf)}`} for reference.
        </p>
        <DivisionPicker
          initial={FIRST_DIVISION}
          divisions={rankings.divisions.map(({ slug, name, fighters }) => ({
            slug,
            name,
            href: paths.ranking(slug),
            list: <RankingList fighters={fighters.slice(0, DIVISION_TOP)} />,
          }))}
        />
      </div>
      {peaks.length > 0 && (
        <div>
          <h2 className="title">The highest Elo ever reached</h2>
          <p className="mt-1 mb-5 text-muted">Each fighter&apos;s best number.</p>
          <ol className="card mt-6">
            {peaks.map(({ fighter, elo, date, eventName }) => (
              <li key={fighter.slug} className="-mb-px border-b border-line">
                <Link
                  href={paths.fighter(fighter.slug)}
                  className="group flex items-center gap-3.5 px-4 py-3 -outline-offset-2 hover:bg-fill"
                >
                  <FighterThumb fighter={fighter} />
                  <span className="min-w-0 grow">
                    <span className="block font-semibold group-hover:underline">
                      {fighter.name}
                    </span>
                    <span className="mt-1 block text-sm text-muted">
                      After {eventName}, {formatDay(date)}
                    </span>
                  </span>
                  <span className="text-lg font-bold tabular-nums">{elo}</span>
                </Link>
              </li>
            ))}
          </ol>
          <More href={paths.records()}>All records and the biggest upsets</More>
        </div>
      )}
    </section>
  );
}
