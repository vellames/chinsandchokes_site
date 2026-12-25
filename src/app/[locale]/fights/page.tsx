import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Form } from '@/components/atoms/form/form';
import { Link } from '@/components/atoms/link/link';
import { FightThumbs } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { Pagination } from '@/components/molecules/pagination/pagination';
import { SectionHeading } from '@/components/molecules/section-heading/section-heading';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { EventList, YearLinks } from '@/components/organisms/event-list/event-list';
import { FightList } from '@/components/organisms/fight-list/fight-list';
import { FightBrowserSkeleton } from '@/components/organisms/search-skeleton/search-skeleton';
import {
  type EventSummary,
  FIGHT_FILTERS,
  type FightFilter,
  type FightsHub,
  getFightsHub,
  MAX_NAME_LENGTH,
  parseFilter,
  parseName,
  searchFights,
  story,
  yearsOf,
} from '@/modules/fights';
import { parsePageNumber } from '@/application/pagination';
import { rich } from '@/i18n/rich';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

/** Year of the oldest event we have, for "since 2025". */
const firstYear = (events: readonly EventSummary[]) => events.at(-1)?.date.slice(0, 4);

export async function generateMetadata(): Promise<Metadata> {
  const { events } = await getFightsHub();
  const since = firstYear(events);
  const t = (await getT()).fights.meta;
  return {
    title: t.title(since),
    description: t.description(since),
    alternates: await pageAlternates(paths.fights()),
  };
}

function searchHref(name: string | null, filter: FightFilter, page = 1): string {
  const params = new URLSearchParams();
  if (name) params.set('fighter', name);
  if (filter !== 'all') params.set('show', filter);
  if (page > 1) params.set('page', String(page));
  const query = params.toString();
  return query ? `${paths.fights()}?${query}` : paths.fights();
}

async function Browser({
  hub,
  searchParams,
}: {
  hub: FightsHub;
  searchParams: PageProps<'/[locale]/fights'>['searchParams'];
}) {
  const params = await searchParams;
  const name = parseName(params.fighter);
  const filter = parseFilter(params.show);
  const page = parsePageNumber(params.page);
  if (page === null) notFound();
  const searching = name !== null || filter !== 'all' || page > 1;
  const results = searching ? await searchFights(name, filter, page) : null;
  if (searching && !results) notFound();
  const [t, locale] = [(await getT()).fights.browse, await getLocale()];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          {results ? (
            <h2 className="title">{t.results(results.total, name)}</h2>
          ) : (
            hub.latest && (
              <>
                <p className="text-muted">{formatDay(hub.latest.event.date, locale)}</p>
                <h2 className="title">{hub.latest.event.name}</h2>
              </>
            )
          )}
        </div>
        <Form
          action={paths.fights()}
          scroll={false}
          className="flex w-full items-end gap-2 sm:w-auto"
          role="search"
        >
          <div className="grow">
            <label htmlFor="fighter" className="mb-1.5 block text-sm text-muted">
              {t.search}
            </label>
            <input
              key={name}
              id="fighter"
              name="fighter"
              type="search"
              defaultValue={name ?? ''}
              maxLength={MAX_NAME_LENGTH}
              className="h-11 w-full field px-3 sm:w-64"
            />
          </div>
          {filter !== 'all' && <input type="hidden" name="show" value={filter} />}
          <button type="submit" className="h-11 cursor-pointer btn px-5">
            {t.submit}
          </button>
        </Form>
      </div>

      <ul className="mt-6 mb-6 flex flex-wrap gap-2" aria-label={t.filter}>
        {FIGHT_FILTERS.map((value) => {
          const on = value === filter;
          return (
            <li key={value}>
              <Link
                href={searchHref(name, value)}
                scroll={false}
                aria-current={on ? 'true' : undefined}
                className="chip"
              >
                {t.filters[value]}
              </Link>
            </li>
          );
        })}
      </ul>

      {results && results.items.length === 0 ? (
        <p className="border-t border-line py-8 text-muted">
          {rich(t.none(firstYear(hub.events) ?? ''), {
            link: (words) => (
              <Link href={paths.fights()} className="link">
                {words}
              </Link>
            ),
          })}
        </p>
      ) : (
        <FightList
          fights={results?.items ?? hub.latest?.fights ?? []}
          showEvent={results !== null}
        />
      )}
      {results && (
        <Pagination
          page={results.page}
          pageCount={results.pageCount}
          href={(p) => searchHref(name, filter, p)}
        />
      )}
    </>
  );
}

/** The result and our card stand out of their line. */
const strong = (words: string) => <b className="font-semibold text-ink">{words}</b>;

export default async function FightsPage({ searchParams }: PageProps<'/[locale]/fights'>) {
  const hub = await getFightsHub();
  const [{ fights: t, chrome }, locale] = [await getT(), await getLocale()];
  if (!hub.latest) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <EmptyState title={t.empty.title}>{t.empty.text}</EmptyState>
      </div>
    );
  }
  const [latestYear, ...olderYears] = yearsOf(hub.events);
  return (
    <>
      <header>
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-9 px-4 pt-10 sm:px-6 sm:pt-12 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <div>
            <h1 className="headline text-5xl sm:text-7xl">
              {t.title(firstYear(hub.events) ?? '')}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{t.intro}</p>
            <p className="mt-2">
              <Link href={paths.closest()} className="link inline-flex min-h-11 items-center">
                {chrome.footer.links.closest}
              </Link>
            </p>
          </div>
          {hub.agreement.decisions > 0 && (
            <div>
              <p className="figure">
                {t.agreement.figure(hub.agreement.sameWinner, hub.agreement.decisions)}
              </p>
              <p className="mt-2.5">{t.agreement.text}</p>
              <p className="mt-1.5 text-sm text-muted">
                {t.agreement.note(formatDay(hub.latest.event.date, locale))}
              </p>
            </div>
          )}
        </div>
      </header>

      {hub.disagreements.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
          <h2 className="title">{t.disagreements.title}</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {hub.disagreements.map((fight) => (
              <li key={fight.id}>
                <Link
                  href={paths.fight(fight.event.slug, fight.slug)}
                  className="card group block h-full p-5 hover:border-edge"
                >
                  <FightThumbs fighters={[fight.fighters.a, fight.fighters.b]} />
                  <span className="mt-4 block text-sm text-muted">
                    {t.eventDay(fight.event.name, formatDay(fight.event.date, locale))}
                  </span>
                  <span className="subtitle mt-1 block group-hover:underline">
                    {story.matchup(fight, locale)}
                  </span>
                  <span className="mt-4 block text-sm text-muted">
                    {rich(t.disagreements.official(story.resultLine(fight, locale)), { b: strong })}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {rich(t.disagreements.ai(story.aiLine(fight, locale)), { b: strong })}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        id="browse"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-16 sm:px-6"
        aria-label={t.browse.label}
      >
        <Suspense fallback={<FightBrowserSkeleton />}>
          <Browser hub={hub} searchParams={searchParams} />
        </Suspense>
      </section>

      {latestYear && (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <SectionHeading>{t.events.title(latestYear)}</SectionHeading>
          <EventList events={hub.events.filter((event) => event.date.startsWith(latestYear))} />
          {olderYears.length > 0 && (
            <>
              <h3 className="subtitle mt-12 mb-5">{t.events.earlier}</h3>
              <YearLinks years={olderYears} />
            </>
          )}
        </section>
      )}
    </>
  );
}
