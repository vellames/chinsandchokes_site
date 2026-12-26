import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { JsonLd } from '@/components/atoms/json-ld/json-ld';
import { Link } from '@/components/atoms/link/link';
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
import { FightSkeleton } from '@/components/templates/story-skeleton/story-skeleton';
import {
  divisionName,
  type Fight,
  getEras,
  getFight,
  getFightsHub,
  getRankings,
  getRecords,
  linkTeams,
  matchups,
  rating,
  scoring,
  story,
} from '@/modules/fights';
import { getArticlesMentioning } from '@/modules/news';
import type { Locale } from '@/core/locale';
import type { Messages } from '@/i18n/messages';
import { rich } from '@/i18n/rich';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { paths, pageUrl } from '@/lib/site';
import { breadcrumbs } from '@/lib/structured-data';

type Props = PageProps<'/[locale]/fights/[event]/[fight]'>;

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
  const [t, locale] = [(await getT()).fight.meta, await getLocale()];
  const title = t.title(story.matchup(fight, locale));
  const description = t.description(
    story.headline(fight, locale),
    story.dek(fight, locale),
    fight.event.name,
    formatDay(fight.event.date, locale),
  );
  return {
    title,
    description,
    alternates: await pageAlternates(paths.fight(event, slug)),
    openGraph: { type: 'article', title, description },
  };
}

async function FightView({ params }: Pick<Props, 'params'>) {
  const { event, fight: slug } = await params;
  const result = await getFight(event, slug);
  if (!result) notFound();
  const { fight, more } = result;
  const [t, locale] = [(await getT()).fight, await getLocale()];
  // Full names: a short one like "Yan" also matches inside other words.
  const [articles, links, teamsA, teamsB] = await Promise.all([
    getArticlesMentioning([fight.fighters.a.name, fight.fighters.b.name]),
    exploreLinks(fight, t.explore, locale),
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
  const lesson = story.lesson(fight, locale);
  const headline = story.headline(fight, locale);
  const disputed = scoring.disputedRounds(fight);
  const initialRound = scoring.decidingRound(fight) ?? disputed.at(-1) ?? fight.endRound;
  const url = pageUrl(locale, paths.fight(event, slug));

  return (
    <article>
      <JsonLd
        data={breadcrumbs(locale, [
          { name: (await getT()).chrome.footer.links.fights, path: paths.fights() },
          { name: fight.event.name, path: paths.fightEvent(fight.event.slug) },
          { name: story.matchup(fight, locale), path: paths.fight(event, slug) },
        ])}
      />
      <header>
        <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
          <p className="text-sm text-muted">
            {rich(
              t.where(
                fight.event.name,
                divisionName(fight.weightClass, locale),
                fight.isTitle,
                formatDay(fight.event.date, locale),
              ),
              {
                event: (words) => (
                  <Link href={paths.fightEvent(fight.event.slug)} className="link">
                    {words}
                  </Link>
                ),
              },
            )}
          </p>
          <div className="mt-4 grid gap-x-14 gap-y-9 lg:grid-cols-[2fr_1fr]">
            <div className="flex flex-col justify-between gap-9">
              <div>
                <h1 className="headline text-4xl sm:text-6xl">{headline}</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
                  {story.dek(fight, locale)}
                </p>
              </div>
              <FightResults fight={fight} officialTotals={officialTotals} />
            </div>
            <div className="grid max-w-sm grid-cols-2 gap-3 self-start">
              {fighters.map(({ fighter, teams }) => (
                <figure key={fighter.slug}>
                  <div className="overflow-hidden">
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
              main={{ href: rematch(fight), label: t.rematch }}
              parts={[
                ...(hasStrip ? [{ id: 'strip', label: t.parts.strip }] : []),
                ...(hasCards ? [{ id: 'scorecards', label: t.parts.scorecards }] : []),
                ...(fight.rounds.length > 0 ? [{ id: 'rounds', label: t.roundByRound }] : []),
                ...(fight.elo && (fight.elo.sides.a || fight.elo.sides.b)
                  ? [{ id: 'elo', label: t.parts.elo }]
                  : []),
                { id: 'explore', label: t.keepExploring },
              ]}
            />
          </div>
        </div>
      </header>

      {hasStrip && (
        <section id="strip" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
          <h2 className="title">{t.strip.title}</h2>
          <p className="mt-2.5 mb-5 max-w-2xl text-muted">{t.strip.text}</p>
          <FightStrip fight={fight} />
        </section>
      )}

      {hasCards && (
        <section id="scorecards" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
          <h2 className="title">
            {scoring.wentToCards(fight.method) ? t.scorecards.title : t.scorecards.titleStopped}
          </h2>
          <p className="mt-2.5 mb-5 max-w-2xl text-muted">{story.cardsNote(fight, locale)}</p>
          <Scorecards fight={fight} />
        </section>
      )}

      {fight.rounds.length > 0 && (
        <section id="rounds" className="scroll-mt-28">
          <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
            <h2 className="title mb-6">{t.roundByRound}</h2>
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
            <h2 className="title">{t.wholeFight}</h2>
            <FightTotals fight={fight} />
          </div>
        )}
        <div>
          <GroundTime fight={fight} />
          {lesson && (
            <div className="mt-10">
              <h3 className="subtitle">{t.lesson}</h3>
              <p className="mt-3 max-w-xl leading-relaxed">{lesson}</p>
            </div>
          )}
          <div className="mt-10">
            <ShareBar url={url} title={headline} />
          </div>
        </div>
      </section>

      <FightElo fight={fight} />
      <ExploreLinks title={t.keepExploring} links={links} />

      {articles.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <SectionHeading>{t.stories}</SectionHeading>
          <ArticleGrid articles={articles} />
        </section>
      )}

      {more.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <h2 className="title mb-6">{t.more(fight.event.name)}</h2>
          <FightList fights={more.slice(0, OTHER_FIGHTS)} />
          <Link
            href={paths.fightEvent(fight.event.slug)}
            className="mt-5 inline-block py-2 font-semibold link"
          >
            {t.fullCard}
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

/** Both careers, a rematch, the division, its eras and the records this fight is part of. */
async function exploreLinks(
  fight: Fight,
  t: Messages['fight']['explore'],
  locale: Locale,
): Promise<ExploreLink[]> {
  const [rankings, { upsets }, eras] = await Promise.all([getRankings(), getRecords(), getEras()]);
  const era = eras.find((division) => division.slug === rating.divisionSlug(fight.weightClass));
  const { a, b } = fight.fighters;
  const division = rankings?.divisions.find((table) => table.name === fight.weightClass);
  const upset = upsets.findIndex((u) => u.id === fight.id) + 1;
  return [
    {
      href: rematch(fight),
      title: t.rematch.title,
      note: t.rematch.note,
      fighters: [a, b],
    },
    ...[a, b].map((fighter): ExploreLink => ({
      href: paths.fighter(fighter.slug),
      title: fighter.name,
      note: t.fighter,
      fighters: [fighter],
    })),
    ...(division
      ? [
          {
            href: paths.ranking(division.slug),
            title: t.ranking.title(divisionName(division.name, locale)),
            note: t.ranking.note(division.fighters.length),
          },
        ]
      : []),
    ...(era
      ? [
          {
            href: paths.era(era.slug),
            title: t.eras.title(divisionName(fight.weightClass, locale)),
            note: t.eras.note,
          },
        ]
      : []),
    ...(fight.aiDisagrees
      ? [
          {
            href: `${paths.fights()}?${new URLSearchParams({ show: 'disagreed' })}#browse`,
            title: t.disagreed.title,
            note: t.disagreed.note,
          },
        ]
      : []),
    ...(upset > 0
      ? [
          {
            href: paths.records(),
            title: t.upset.title(upset),
            note: t.upset.note,
          },
        ]
      : []),
  ];
}

export default function FightPage({ params }: Props) {
  return (
    <Suspense fallback={<FightSkeleton />}>
      <FightView params={params} />
    </Suspense>
  );
}
