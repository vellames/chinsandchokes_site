import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Link } from '@/components/atoms/link/link';
import { FighterPhoto } from '@/components/atoms/fighter-photo/fighter-photo';
import { FightThumbs } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { LinkMenu } from '@/components/molecules/link-menu/link-menu';
import { PhotoCredits } from '@/components/molecules/photo-credits/photo-credits';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { RoundPicks } from '@/components/organisms/round-picks/round-picks';
import { ClosestSkeleton } from '@/components/templates/poster-skeleton/poster-skeleton';
import {
  type CloseFilter,
  type ClosestFights,
  divisionName,
  getClosestFights,
  parseCloseFilter,
  rating,
  story,
} from '@/modules/fights';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

const SHOWN = 30;

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getT()).closest.meta;
  return {
    title: t.title,
    description: t.description,
    alternates: await pageAlternates(paths.closest()),
  };
}

const showOf = (filter: CloseFilter) =>
  filter.kind === 'division'
    ? filter.slug
    : filter.kind === 'year'
      ? filter.year
      : filter.kind === 'titles'
        ? 'titles'
        : undefined;

async function Hero({ hero }: { hero: NonNullable<ClosestFights['hero']> }) {
  const [t, locale] = [(await getT()).closest, await getLocale()];
  const { fight, alike, split, rounds } = hero;
  return (
    <>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        {t.intro(alike, split, rounds)}
      </p>
      <div className="mt-9 grid items-center gap-x-12 gap-y-9 lg:grid-cols-2">
        <div>
          <div className="grid grid-cols-2">
            {[fight.fighters.a, fight.fighters.b].map((fighter) => (
              <FighterPhoto
                key={fighter.slug}
                fighter={fighter}
                sizes="(min-width: 1024px) 264px, 50vw"
                eager
              />
            ))}
          </div>
          <div className="slab relative mx-4 -mt-6 bg-lime px-4 py-3 text-center text-charcoal">
            <h2 className="slab-in num uppercase">{story.matchup(fight, locale)}</h2>
          </div>
          <p className="mt-4 text-muted">
            {t.where(
              story.resultLine(fight, locale),
              fight.event.name,
              formatDay(fight.event.date, locale),
            )}
          </p>
        </div>
        <div>
          <RoundPicks fight={fight} label={t.rounds} />
          <Link
            href={paths.fight(fight.event.slug, fight.slug)}
            className="btn mt-6 inline-flex min-h-11 items-center px-5"
          >
            {t.roundByRound}
          </Link>
        </div>
      </div>
    </>
  );
}

async function View({ searchParams }: Pick<PageProps<'/[locale]/closest-fights'>, 'searchParams'>) {
  const filter = parseCloseFilter((await searchParams).show);
  const { hero, list, total, divisions, years } = await getClosestFights(filter, SHOWN);
  const [t, locale] = [(await getT()).closest, await getLocale()];
  const nameOf = (name: string) => divisionName(name, locale);
  const picked = divisions.find(
    (d) => filter.kind === 'division' && rating.divisionSlug(d) === filter.slug,
  );
  const title =
    filter.kind === 'all'
      ? t.list.rest
      : filter.kind === 'titles'
        ? t.list.titles
        : t.list.of(picked ? nameOf(picked) : (showOf(filter) ?? ''));
  const here = paths.closest(showOf(filter));
  return (
    <>
      <header data-theme="dark" className="band">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-12 sm:pb-14">
          <h1 className="headline text-5xl sm:text-7xl">{t.title}</h1>
          {hero && <Hero hero={hero} />}
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        {!hero ? (
          <EmptyState title={t.empty} />
        ) : (
          <>
            <section>
              <h2 id="closest-list" className="title">
                {title}
              </h2>
              <div role="group" aria-label={t.list.filter} className="mt-5 flex flex-wrap gap-2">
                {[
                  { href: paths.closest(), label: t.list.all },
                  { href: paths.closest('titles'), label: t.list.titleFights },
                ].map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    scroll={false}
                    aria-current={href === here ? 'page' : undefined}
                    className="chip"
                  >
                    {label}
                  </Link>
                ))}
                <LinkMenu
                  compact
                  label={t.list.byDivision}
                  links={divisions.map((d) => ({
                    href: paths.closest(rating.divisionSlug(d)),
                    label: nameOf(d),
                  }))}
                  current={here}
                />
                <LinkMenu
                  compact
                  label={t.list.byYear}
                  links={years.map((year) => ({ href: paths.closest(year), label: year }))}
                  current={here}
                />
              </div>
              {list.length === 0 ? (
                <p className="card mt-6 py-8 text-muted">{t.list.none}</p>
              ) : (
                <ol aria-labelledby="closest-list" className="card mt-6">
                  {list.map(({ place, fight, split, rounds, sureness }) => (
                    <li key={fight.id} className="-mb-px border-b border-line">
                      <Link
                        href={paths.fight(fight.event.slug, fight.slug)}
                        className="group grid grid-cols-[2rem_auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 py-3.5 -outline-offset-2 hover:bg-fill sm:grid-cols-[2.5rem_auto_minmax(0,1fr)_7.5rem_7.5rem] sm:gap-x-4 sm:pr-2 sm:pl-1"
                      >
                        <span className="num text-muted">{place}</span>
                        <FightThumbs fighters={[fight.fighters.a, fight.fighters.b]} />
                        <span className="min-w-0">
                          <span className="subtitle block group-hover:underline">
                            {story.matchup(fight, locale)}
                          </span>
                          <span className="block text-sm text-muted">
                            {t.where(
                              story.resultLine(fight, locale),
                              fight.event.name,
                              formatDay(fight.event.date, locale),
                            )}
                          </span>
                        </span>
                        <span className="col-start-3 flex gap-6 sm:contents">
                          <span>
                            <span className="num block uppercase">
                              {t.list.split(split, rounds)}
                            </span>
                            <span className="block text-sm text-muted">{t.list.splitNote}</span>
                          </span>
                          <span>
                            <span className="num block">
                              {t.list.sure(Math.round(sureness * 100))}
                            </span>
                            <span className="block text-sm text-muted">{t.list.sureNote}</span>
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              )}
              <p className="mt-4 max-w-3xl text-sm text-muted">{t.note(total)}</p>
            </section>
            <PhotoCredits fighters={[hero.fight.fighters.a, hero.fight.fighters.b]} />
          </>
        )}
      </div>
    </>
  );
}

export default function ClosestFightsPage({ searchParams }: PageProps<'/[locale]/closest-fights'>) {
  return (
    <Suspense fallback={<ClosestSkeleton />}>
      <View searchParams={searchParams} />
    </Suspense>
  );
}
