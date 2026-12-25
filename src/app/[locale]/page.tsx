import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { JsonLd } from '@/components/atoms/json-ld/json-ld';
import { Link } from '@/components/atoms/link/link';
import { FighterPhoto } from '@/components/atoms/fighter-photo/fighter-photo';
import { EloChange } from '@/components/atoms/elo-change/elo-change';
import { FighterThumb, FightThumbs } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ArticleCard } from '@/components/molecules/article-card/article-card';
import { FighterSearch } from '@/components/molecules/fighter-search/fighter-search';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { ListPicker } from '@/components/organisms/list-picker/list-picker';
import { PeakQuestion } from '@/components/organisms/peak-question/peak-question';
import { LeadStory } from '@/components/organisms/lead-story/lead-story';
import { RankingList } from '@/components/organisms/ranking-list/ranking-list';
import { Scorecards } from '@/components/organisms/scorecards/scorecards';
import {
  divisionName,
  eras,
  type FightsHome,
  getFightsHome,
  headlines,
  matchups,
  rating,
  type Rankings,
  scoring,
  story,
} from '@/modules/fights';
import { getHome } from '@/modules/news';
import type { Locale } from '@/core/locale';
import type { Messages } from '@/i18n/messages';
import { rich } from '@/i18n/rich';
import { getLocale, getT, useLocale, useT } from '@/i18n/server';
import { formatDay } from '@/lib/dates';
import { pageAlternates } from '@/lib/alternates';
import { paths, site } from '@/lib/site';
import { siteData } from '@/lib/structured-data';

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = (await getT()).home.meta;
  // The front page opens with what people search for; the name of the site comes after it, like on the others.
  return {
    title: { absolute: `${title} | ${site.name}` },
    description,
    alternates: await pageAlternates(paths.home()),
  };
}

const STORIES = 4;
const DIVISION_TOP = 5;
const FIRST_DIVISION = 'lightweight';

const WRAP = 'mx-auto max-w-6xl px-4 sm:px-6';

/** Elo and the AI judge first, the news after them. Every headline is written from the latest import. */
export default async function HomePage() {
  const [{ lead, latest }, fights] = await Promise.all([getHome(), getFightsHome()]);
  const stories = [...(lead ? [lead] : []), ...latest];
  const { leaders, rankings, moves, disagreement, peaks, era, question, upset } = fights;
  const t = await getT();

  if (!lead && !leaders && !disagreement) {
    return (
      <div className={`${WRAP} py-16`}>
        <EmptyState title={t.home.emptyTitle}>{t.chrome.description}</EmptyState>
      </div>
    );
  }
  // Before the first ratings import there is no number to open with, so the top story does.
  const news = leaders ? stories.slice(0, STORIES) : stories.slice(1, STORIES + 1);
  return (
    <>
      <JsonLd data={siteData(await getLocale())} />
      {leaders ? (
        <Hero leaders={leaders} names={rating.rankedNames(fights.rankings)} />
      ) : (
        lead && <LeadStory article={lead} />
      )}
      {moves && <Moves moves={moves} rankings={rankings} />}
      <Teasers era={era} question={question} />
      {leaders && <Daily />}
      {disagreement && <Judge disagreement={disagreement} />}
      {rankings && <Divisions rankings={rankings} peaks={peaks} />}
      {upset && <Upset fight={upset} />}
      {news.length > 0 && (
        <section>
          <div className={`${WRAP} pt-14`}>
            <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 className="title">{t.home.news.title}</h2>
              <More href={paths.latest()}>{t.home.news.all}</More>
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
  leaders: { fighters, listed, best },
  names,
}: {
  leaders: NonNullable<FightsHome['leaders']>;
  names: readonly string[];
}) {
  const t = useT().home.hero;
  const locale = useLocale();
  const [first, ...rest] = fighters.map((ranked) => {
    const { fighter, division, elo, official } = ranked;
    const peak = best[fighter.slug];
    const champion = official.some((o) => o.rank === 0 && o.division === division);
    const form = peak !== undefined ? headlines.formLine(elo, peak, locale) : null;
    return { ...ranked, line: t.line(divisionName(division, locale), champion, form) };
  });
  return (
    <div data-theme="dark" className="band">
      <div
        className={`${WRAP} grid items-center gap-x-14 gap-y-10 pt-10 pb-12 sm:pt-16 sm:pb-16 lg:grid-cols-[1.35fr_1fr]`}
      >
        <div>
          <h1 className="headline text-6xl text-balance sm:text-7xl xl:text-8xl">
            {rich(t.title, { best: (words) => <span className="text-lime">{words}</span> })}
          </h1>
          <p className="mt-6 max-w-[42ch] text-lg text-muted sm:text-xl">{t.text}</p>
          <FighterSearch id="home-search" className="mt-7 max-w-md" suggestions={names} />
          <div className="mt-2 flex flex-wrap gap-x-6">
            <More href={paths.elo()}>{t.howItWorks}</More>
            <More href={paths.compare()}>{t.compare}</More>
          </div>
        </div>
        {/* One region for the leaders: its three blocks sit straight on the grid of the band. */}
        <section aria-labelledby="leaders" className="contents">
          <div className="min-w-0">
            <h2 id="leaders" className="kicker mb-3 text-muted">
              {t.leaders}
            </h2>
            {first && (
              <Link
                href={paths.fighter(first.fighter.slug)}
                className="group relative mr-3 mb-3 block"
              >
                <span aria-hidden="true" className="absolute inset-0 translate-3 bg-lime" />
                <div className="relative bg-graphite">
                  <FighterPhoto fighter={first.fighter} sizes="(min-width: 1024px) 440px, 92vw" />
                  <span aria-hidden="true" className="headline absolute top-3 left-5 text-8xl">
                    1
                  </span>
                  <div className="flex items-end justify-between gap-4 p-4 sm:p-5">
                    <div className="flex min-w-0 flex-col-reverse gap-1.5">
                      <span className="headline text-3xl group-hover:underline sm:text-4xl">
                        {first.fighter.name}
                      </span>
                      <span className="kicker text-lime">{first.line}</span>
                    </div>
                    <span className="headline shrink-0 bg-lime px-2.5 pt-1.5 pb-0.5 text-5xl text-charcoal">
                      {first.elo}
                    </span>
                  </div>
                </div>
              </Link>
            )}
          </div>
          {rest.length > 0 && (
            <ol start={2} className="grid grid-cols-2 gap-4 lg:col-span-2 lg:grid-cols-4">
              {rest.map(({ fighter, elo, line }, i) => (
                <li key={fighter.slug}>
                  <Link
                    href={paths.fighter(fighter.slug)}
                    className="group flex h-full flex-col bg-graphite"
                  >
                    <div className="relative">
                      <FighterPhoto fighter={fighter} sizes="(min-width: 1024px) 270px, 46vw" />
                      <span
                        aria-hidden="true"
                        className="headline absolute top-2 left-3 text-5xl sm:text-6xl"
                      >
                        {i + 2}
                      </span>
                    </div>
                    <div className="flex grow flex-wrap items-end justify-between gap-x-3 gap-y-1 p-3 sm:p-4">
                      <span className="min-w-0">
                        <span className="headline block text-2xl group-hover:underline">
                          {fighter.name}
                        </span>
                        <span className="mt-1 block text-sm text-muted">{line}</span>
                      </span>
                      <span className="num">{elo}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          )}
          <div className="-mt-6 lg:col-span-2">
            <More href={paths.ranking('pound-for-pound')}>{t.seeTop(listed)}</More>
          </div>
        </section>
      </div>
    </div>
  );
}

/** How many of our ranked places are worth a mention next to a name. */
const RANKED = 15;

function Moves({
  moves: { event, card, climbs, drops },
  rankings,
}: {
  moves: NonNullable<FightsHome['moves']>;
  rankings: Rankings | null;
}) {
  const t = useT().home.moves;
  const locale = useLocale();
  const headline = headlines.eventHeadline(card, locale);
  const widest = Math.max(...[...climbs, ...drops].map((m) => Math.abs(m.change)));
  const ranked = (rankings?.divisions ?? []).flatMap((division) => division.fighters);
  const place = (slug: string) => {
    const found = ranked.find((r) => r.fighter.slug === slug && r.divisionRank <= RANKED);
    return found
      ? { rank: found.divisionRank, division: divisionName(found.division, locale) }
      : null;
  };
  const lists = [
    { label: t.climbs, movers: climbs, bar: 'bg-lime' },
    { label: t.drops, movers: drops, bar: 'bg-edge' },
  ].filter((list) => list.movers.length > 0);
  return (
    <section className={`${WRAP} pt-14`}>
      <h2 className="title">{t.title(event.name)}</h2>
      <p className="mt-1 mb-5 max-w-[66ch] text-muted">
        {t.text(headline, formatDay(event.date, locale))}
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {lists.map(({ label, movers, bar }) => (
          <div key={label} className="card">
            <h3 className="kicker px-1 py-2.5 text-muted sm:px-2">{label}</h3>
            <ol aria-label={label}>
              {movers.map(({ fighter, fight, change, after }) => {
                const corner = fight.fighters.a.slug === fighter.slug ? 'a' : 'b';
                const opponent = fight.fighters[scoring.other(corner)];
                const outcome =
                  fight.winner === null ? 'none' : fight.winner === corner ? 'win' : 'loss';
                return (
                  <li key={fighter.slug} className="border-t border-line">
                    <Link
                      href={`${paths.fight(fight.event.slug, fight.slug)}#elo`}
                      className="group flex min-h-16 items-center gap-3 px-4 py-2.5 -outline-offset-2 hover:bg-fill"
                    >
                      <FighterThumb fighter={fighter} />
                      <span className="min-w-0 grow">
                        <span className="block font-semibold group-hover:underline">
                          {fighter.name}
                        </span>
                        <span className="block text-sm text-muted">
                          {change > 0
                            ? t.climbed(outcome, opponent.name, story.howItEnded(fight, locale))
                            : t.dropped(outcome, opponent.name, after, place(fighter.slug))}
                        </span>
                      </span>
                      <span aria-hidden="true" className="hidden w-28 justify-end sm:flex">
                        <span
                          className={`h-2 ${bar}`}
                          style={{ width: `${Math.round((100 * Math.abs(change)) / widest)}%` }}
                        />
                      </span>
                      <EloChange change={change} className="min-w-14 text-[0.9375rem]" />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
      <More href={paths.fightEvent(event.slug)}>{t.seeAll(event.fightCount)}</More>
    </section>
  );
}

/** Two ways into the history: who ruled a division, and a guess about two of the best numbers ever. */
function Teasers({ era, question }: Pick<FightsHome, 'era' | 'question'>) {
  const t = useT().home;
  const locale = useLocale();
  if (!era && !question) return null;
  const pair =
    question && [...question].sort((x, y) => x.fighter.name.localeCompare(y.fighter.name));
  return (
    <section className={`${WRAP} grid gap-4 pt-14 lg:grid-cols-2`}>
      {era && (
        <Link
          href={paths.era(era.division.slug)}
          className="card group flex flex-col gap-3 p-5 hover:border-edge sm:p-6"
        >
          <span className="kicker text-muted">{t.eras.kicker}</span>
          <span className="title group-hover:underline">{t.eras.title}</span>
          <span className="text-muted">
            {t.eras.text(
              era.reign.fighter.name,
              divisionName(era.division.name, locale),
              eras.reignText(era.reign, locale),
            )}
          </span>
          <span aria-hidden="true" className="flex h-7 gap-0.5">
            {era.division.reigns.map((reign) => (
              <span
                key={reign.from}
                title={t.eras.reign(reign.fighter.name, eras.reignText(reign, locale))}
                style={{ flexGrow: reign.years }}
                className={`basis-0 ${reign === era.reign ? 'bg-lime' : reign.years >= eras.ERA_YEARS ? 'bg-edge' : 'bg-fill'}`}
              />
            ))}
          </span>
          <span className="link mt-auto self-start">{t.eras.more}</span>
        </Link>
      )}
      {pair?.[0] && pair[1] && (
        <div className="card p-5 sm:p-6">
          <p className="kicker text-muted">{t.question.kicker}</p>
          <h2 className="title mb-4">{t.question.title}</h2>
          <PeakQuestion
            href={paths.matchup(matchups.pairSlug(pair[0].fighter.slug, pair[1].fighter.slug))}
            options={[toOption(pair[0], t.question, locale), toOption(pair[1], t.question, locale)]}
          />
        </div>
      )}
    </section>
  );
}

/** The way into the fighter of the day. The drawing stays a mystery until the reader plays. */
function Daily() {
  const t = useT().daily.teaser;
  return (
    <section className={`${WRAP} pt-14`}>
      <Link
        href={paths.daily()}
        className="card group flex flex-wrap items-center gap-x-5 gap-y-3 p-5 hover:border-edge sm:p-6"
      >
        <span
          aria-hidden="true"
          className="headline grid h-16 w-13 shrink-0 place-items-center bg-lime text-5xl text-charcoal"
        >
          ?
        </span>
        <span className="min-w-0 grow basis-60">
          <span className="title block group-hover:underline">{t.title}</span>{' '}
          <span className="mt-1 block text-muted">{t.text}</span>
        </span>{' '}
        <span className="link">{t.action}</span>
      </Link>
    </section>
  );
}

const toOption = (
  { fighter, elo, date, eventName }: FightsHome['peaks'][number],
  t: Messages['home']['question'],
  locale: Locale,
) => ({
  name: fighter.name,
  peak: elo,
  when: t.when(eventName, formatDay(date, locale)),
  thumb: <FighterThumb fighter={fighter} />,
});

function Upset({ fight }: { fight: NonNullable<FightsHome['upset']> }) {
  const t = useT().home;
  const locale = useLocale();
  const { winner } = fight;
  const mine = winner && fight.elo?.sides[winner];
  const theirs = winner && fight.elo?.sides[scoring.other(winner)];
  if (!winner || !mine || !theirs) return null;
  const chance = Math.round(100 * rating.winChance(mine.before, theirs.before));
  return (
    <section className={`${WRAP} pt-14`}>
      <Link
        href={paths.records()}
        className="card group flex flex-wrap items-center gap-x-5 gap-y-3 p-5 hover:border-edge sm:p-6"
      >
        <FightThumbs fighters={[fight.fighters[winner], fight.fighters[scoring.other(winner)]]} />
        <span className="min-w-0 grow basis-72">
          <span className="kicker block text-muted">{t.upset.kicker}</span>
          <span className="block text-lg font-semibold group-hover:underline">
            {t.upset.title(
              fight.fighters[winner].name,
              fight.fighters[scoring.other(winner)].name,
              chance,
            )}
          </span>
          <span className="block text-sm text-muted">
            {t.upset.text(
              story.howItEnded(fight, locale),
              fight.event.name,
              formatDay(fight.event.date, locale),
            )}
          </span>
        </span>
        <span aria-hidden="true" className="figure text-6xl">
          {t.percent(chance)}
        </span>
      </Link>
    </section>
  );
}

function Judge({
  disagreement: { feature, more },
}: {
  disagreement: NonNullable<FightsHome['disagreement']>;
}) {
  const t = useT().home.judge;
  const locale = useLocale();
  const text = headlines.disagreementText(feature, locale);
  return (
    <section className={`${WRAP} pt-14`}>
      <h2 className="title">{t.title}</h2>
      <p className="mt-1 mb-5 max-w-[66ch] text-muted">{t.text}</p>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="subtitle">
          {headlines.disagreementHeadline(feature, locale) ?? story.headline(feature, locale)}
        </h3>
        <p className="text-sm text-muted">
          {t.eventDay(feature.event.name, formatDay(feature.event.date, locale))}
        </p>
      </div>
      <Scorecards fight={feature} />
      {text && <p className="mt-5 max-w-[75ch] border-l-4 border-lime pl-4">{text}</p>}
      <More href={paths.fight(feature.event.slug, feature.slug)}>{t.roundByRound}</More>
      {more.length > 0 && (
        <>
          <h3 className="subtitle mt-7 mb-3">{t.also}</h3>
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
                      {story.matchup(fight, locale)}
                    </span>
                    <span className="block text-sm text-muted">
                      {t.cards(story.resultLine(fight, locale), story.aiLine(fight, locale))}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
      <More href={paths.fights()}>{t.every}</More>
    </section>
  );
}

function Divisions({ rankings, peaks }: { rankings: Rankings; peaks: FightsHome['peaks'] }) {
  const t = useT().home;
  const locale = useLocale();
  return (
    <section className={`${WRAP} grid gap-x-8 gap-y-14 pt-14 lg:grid-cols-[1.9fr_1fr]`}>
      <div>
        <h2 className="title">{t.divisions.title}</h2>
        <p className="mt-1 mb-5 text-muted">
          {t.divisions.text(
            rankings.officialAsOf ? formatDay(rankings.officialAsOf, locale) : null,
          )}
        </p>
        <ListPicker
          label={t.divisions.label}
          initial={FIRST_DIVISION}
          lists={rankings.divisions.map(({ slug, name, fighters }) => ({
            slug,
            name: divisionName(name, locale),
            href: paths.ranking(slug),
            more: t.divisions.full(divisionName(name, locale)),
            list: <RankingList fighters={fighters.slice(0, DIVISION_TOP)} />,
          }))}
        />
      </div>
      {peaks.length > 0 && (
        <div>
          <h2 className="title">{t.peaks.title}</h2>
          <p className="mt-1 mb-5 text-muted">{t.peaks.text}</p>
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
                      {t.peaks.when(eventName, formatDay(date, locale))}
                    </span>
                  </span>
                  <span className="num">{elo}</span>
                </Link>
              </li>
            ))}
          </ol>
          <More href={paths.records()}>{t.peaks.more}</More>
        </div>
      )}
    </section>
  );
}
