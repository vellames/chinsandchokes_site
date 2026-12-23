import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { FighterThumb, FightThumbs } from "@/components/atoms/fighter-thumb";
import { ArticleCard } from "@/components/molecules/article-card";
import { FighterSearch } from "@/components/molecules/fighter-search";
import { DivisionPicker } from "@/components/organisms/division-picker";
import { EloLeaders } from "@/components/organisms/elo-leaders";
import { EloMoves } from "@/components/organisms/elo-moves";
import { EmptyState } from "@/components/organisms/empty-state";
import { LeadStory } from "@/components/organisms/lead-story";
import { RankingList } from "@/components/organisms/ranking-list";
import { Scorecards } from "@/components/organisms/scorecards";
import { type FightsHome, getFightsHome, headlines, rating, type Rankings, story } from "@/modules/fights";
import { getHome } from "@/modules/news";
import { formatDay } from "@/lib/dates";
import { paths, site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: paths.home() } };

const STORIES = 4;
const DIVISION_TOP = 5;
const FIRST_DIVISION = "lightweight";

const WRAP = "mx-auto max-w-7xl px-4 sm:px-6";
const H2 = "headline text-4xl sm:text-5xl lg:text-6xl";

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
      {leaders ? <Hero leaders={leaders} names={rating.rankedNames(fights.rankings)} /> : lead && <LeadStory article={lead} />}
      {moves && <Moves moves={moves} rankings={rankings} />}
      {disagreement && <Judge disagreement={disagreement} />}
      {rankings && <Divisions rankings={rankings} peaks={peaks} />}
      {news.length > 0 && (
        <section className="border-t border-line">
          <div className={`${WRAP} pt-12 sm:pt-16`}>
            <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 className="headline text-4xl sm:text-5xl">News and breakdowns</h2>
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
    <Link href={href} className="inline-flex min-h-11 items-center font-semibold text-lime underline-offset-4 hover:underline">
      {children}
    </Link>
  );
}

function Hero({ leaders: { fighters, history, listed }, names }: { leaders: NonNullable<FightsHome["leaders"]>; names: readonly string[] }) {
  const gap = headlines.lead(fighters);
  const first = fighters[0]?.fighter.name;
  const points = new Map(history.map((h) => [h.slug, h.points]));
  return (
    <section className={`${WRAP} grid items-center gap-x-16 gap-y-10 py-9 sm:py-14 lg:grid-cols-[1fr_1.35fr]`}>
      <div>
        <h1 className="headline text-[3.25rem] leading-[0.9] sm:text-7xl xl:text-[5.5rem]">
          {gap ? (
            <>
              {first} is No. 1 by{" "}
              <span className="text-lime">
                {gap} {gap === 1 ? "point" : "points"}
              </span>
            </>
          ) : (
            <>
              The best in the UFC, <span className="text-lime">by results only</span>
            </>
          )}
        </h1>
        <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-muted">
          Our Elo rates every UFC fighter since 1993 from one thing: who beat whom, and how. No votes.{" "}
          <Link href={`${paths.rankings()}#how`} className="text-lime underline underline-offset-2">
            How it works
          </Link>
        </p>
        <FighterSearch id="home-search" className="mt-7 max-w-md" suggestions={names} />
        <More href={paths.compare()}>Compare two fighters</More>
      </div>
      <div className="min-w-0">
        <EloLeaders
          leaders={fighters.map(({ fighter, division, elo, official }) => ({
            slug: fighter.slug,
            name: fighter.name,
            shortName: fighter.shortName,
            division,
            elo,
            champion: rating.isChampion(official),
            points: points.get(fighter.slug) ?? [],
          }))}
        />
        <More href={paths.ranking("pound-for-pound")}>See the top {listed}, pound for pound</More>
      </div>
    </section>
  );
}

function Moves({ moves: { event, card, top }, rankings }: { moves: NonNullable<FightsHome["moves"]>; rankings: Rankings | null }) {
  const official = new Map((rankings?.divisions ?? []).flatMap((d) => d.fighters.map((f) => [f.fighter.slug, f.official] as const)));
  return (
    <section className="border-t border-line">
      <div className={`${WRAP} py-12 sm:py-16`}>
        <h2 className={`${H2} max-w-[34ch] text-balance`}>{headlines.eventHeadline(card) ?? `How ${event.name} moved the numbers`}</h2>
        <p className="mt-3.5 mb-7 max-w-[60ch] text-lg text-muted">
          What {event.name} did to our Elo, on {formatDay(event.date)}. The dot is where each fighter finished the night:{" "}
          <b className="text-lime">winners in lime</b>, <b className="text-bone">losers in white</b>.
        </p>
        <EloMoves fights={top} official={official} />
        <div className="border-t border-line pt-1">
          <More href={paths.fightEvent(event.slug)}>All {event.fightCount} fights on the card</More>
        </div>
      </div>
    </section>
  );
}

function Judge({ disagreement: { feature, more } }: { disagreement: NonNullable<FightsHome["disagreement"]> }) {
  const text = headlines.disagreementText(feature);
  const href = paths.fight(feature.event.slug, feature.slug);
  return (
    <section className="border-y border-line bg-graphite-2">
      <div className={`${WRAP} py-12 sm:py-16`}>
        <h2 className={`${H2} max-w-[34ch] text-balance`}>{headlines.disagreementHeadline(feature) ?? story.headline(feature)}</h2>
        <div className="mt-7 grid gap-x-14 gap-y-9 lg:grid-cols-[1.9fr_1fr]">
          <Scorecards fight={feature} />
          <div>
            {text && <p className="text-lg leading-relaxed">{text}</p>}
            <p className="mt-2.5 text-[0.95rem] text-muted">
              {feature.event.name}, {formatDay(feature.event.date)}
            </p>
            <More href={href}>See this fight round by round</More>
            {more.length > 0 && (
              <>
                <h3 className="headline mt-6 mb-3 text-2xl">It also disagreed here</h3>
                <ul>
                  {more.map((fight) => (
                    <li key={fight.id} className="border-t border-line">
                      <Link href={paths.fight(fight.event.slug, fight.slug)} className="group flex items-center gap-3.5 py-3.5">
                        <FightThumbs fighters={[fight.fighters.a, fight.fighters.b]} />
                        <span className="min-w-0">
                          <span className="headline block text-2xl group-hover:text-lime">{story.matchup(fight)}</span>
                          <span className="mt-1 block text-[0.95rem] text-muted">
                            Official: {story.resultLine(fight)}. Our AI judge: {story.aiLine(fight)}.
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
        <p className="mt-7 max-w-[80ch] text-[0.95rem] leading-relaxed text-muted">
          Our AI judge scores each round from its stats and doesn&apos;t watch the fight. In a test on UFC decisions from July to December
          2026, it agreed with each official judge on 83.1% of round winners.
        </p>
        <More href={paths.fights()}>Every fight, round by round</More>
      </div>
    </section>
  );
}

function Divisions({ rankings, peaks }: { rankings: Rankings; peaks: FightsHome["peaks"] }) {
  return (
    <section className={`${WRAP} grid gap-x-16 gap-y-14 py-12 sm:py-16 lg:grid-cols-[1.9fr_1fr]`}>
      <div>
        <h2 className={H2}>Who&apos;s best at each weight</h2>
        <p className="mt-3 mb-6 text-muted">
          Our order, with each fighter&apos;s place in the UFC&apos;s own ranking{rankings.officialAsOf && ` of ${formatDay(rankings.officialAsOf)}`} for
          reference.
        </p>
        <DivisionPicker
          initial={FIRST_DIVISION}
          divisions={rankings.divisions.map(({ slug, name, fighters }) => ({
            slug,
            name,
            href: paths.ranking(slug),
            list: <RankingList fighters={fighters.slice(0, DIVISION_TOP)} wide />,
          }))}
        />
      </div>
      {peaks.length > 0 && (
        <div>
          <h2 className="headline text-4xl">The highest Elo ever reached</h2>
          <ol className="mt-6 border-t border-line">
            {peaks.map(({ fighter, elo, date, eventName }, i) => (
              <li key={fighter.slug} className="border-b border-line">
                <Link href={paths.fighter(fighter.slug)} className="group flex items-center gap-3.5 py-3">
                  <FighterThumb shortName={fighter.shortName} className="w-11" />
                  <span className="min-w-0 grow">
                    <span className="headline block text-2xl group-hover:text-lime">{fighter.name}</span>
                    <span className="mt-1 block text-sm text-muted">
                      After {eventName}, {formatDay(date)}
                    </span>
                  </span>
                  <span className={`headline text-3xl ${i === 0 ? "text-lime" : ""}`}>{elo}</span>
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
