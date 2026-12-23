import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FightThumbs } from "@/components/atoms/fighter-thumb";
import { Pagination } from "@/components/molecules/pagination";
import { SectionHeading } from "@/components/molecules/section-heading";
import { EmptyState } from "@/components/organisms/empty-state";
import { EventList, YearLinks } from "@/components/organisms/event-list";
import { FightList } from "@/components/organisms/fight-list";
import { type EventSummary, type FightFilter, type FightsHub, getFightsHub, MAX_NAME_LENGTH, parseFilter, parseName, searchFights, story, yearsOf } from "@/modules/fights";
import { parsePageNumber } from "@/modules/news";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";

/** Year of the oldest event we have, for "since 2025". */
const firstYear = (events: readonly EventSummary[]) => events.at(-1)?.date.slice(0, 4);

export async function generateMetadata(): Promise<Metadata> {
  const { events } = await getFightsHub();
  const since = firstYear(events);
  return {
    title: since ? `UFC fights since ${since}, round by round` : "UFC fights, round by round",
    description: `Results, official scorecards and our AI judge for every UFC fight${since ? ` since ${since}` : ""}. Find the round that decided it.`,
    alternates: { canonical: paths.fights() },
  };
}

const FILTERS: { value: FightFilter; label: string }[] = [
  { value: "all", label: "All fights" },
  { value: "decisions", label: "Went to the judges" },
  { value: "finishes", label: "Finishes" },
  { value: "disagreed", label: "AI judge disagreed" },
];

function searchHref(name: string | null, filter: FightFilter, page = 1): string {
  const params = new URLSearchParams();
  if (name) params.set("fighter", name);
  if (filter !== "all") params.set("show", filter);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `${paths.fights()}?${query}` : paths.fights();
}

async function Browser({ hub, searchParams }: { hub: FightsHub; searchParams: PageProps<"/fights">["searchParams"] }) {
  const params = await searchParams;
  const name = parseName(params.fighter);
  const filter = parseFilter(params.show);
  const page = parsePageNumber(params.page);
  if (page === null) notFound();
  const searching = name !== null || filter !== "all" || page > 1;
  const results = searching ? await searchFights(name, filter, page) : null;
  if (searching && !results) notFound();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          {results ? (
            <h2 className="headline text-4xl sm:text-5xl">
              {results.total.toLocaleString("en-US")} {results.total === 1 ? "fight" : "fights"}
              {name && ` for “${name}”`}
            </h2>
          ) : (
            hub.latest && (
              <>
                <p className="text-muted">{formatDay(hub.latest.event.date)}</p>
                <h2 className="headline mt-1.5 text-4xl sm:text-5xl">{hub.latest.event.name}</h2>
              </>
            )
          )}
        </div>
        <Form action={paths.fights()} scroll={false} className="flex w-full items-end gap-2 sm:w-auto" role="search">
          <div className="grow">
            <label htmlFor="fighter" className="mb-1.5 block text-sm text-muted">
              Find a fighter
            </label>
            <input
              key={name}
              id="fighter"
              name="fighter"
              type="search"
              defaultValue={name ?? ""}
              maxLength={MAX_NAME_LENGTH}
              className="h-11 w-full border border-muted/50 bg-graphite-2 px-3 text-bone sm:w-64"
            />
          </div>
          {filter !== "all" && <input type="hidden" name="show" value={filter} />}
          <button type="submit" className="h-11 cursor-pointer bg-bone px-5 font-semibold text-charcoal hover:bg-lime">
            Search
          </button>
        </Form>
      </div>

      <ul className="mt-6 mb-6 flex flex-wrap gap-2" aria-label="Filter fights">
        {FILTERS.map(({ value, label }) => {
          const on = value === filter;
          return (
            <li key={value}>
              <Link
                href={searchHref(name, value)}
                scroll={false}
                aria-current={on ? "true" : undefined}
                className={`flex min-h-11 items-center border px-4 text-[0.95rem] font-semibold ${
                  on ? "border-lime bg-lime text-charcoal" : "border-muted/50 text-bone hover:border-lime"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>

      {results && results.items.length === 0 ? (
        <p className="border-t border-line py-8 text-muted">
          No UFC fight since {firstYear(hub.events)} matches. Check the spelling, or{" "}
          <Link href={paths.fights()} className="text-lime underline underline-offset-2">
            start over
          </Link>
          .
        </p>
      ) : (
        <FightList fights={results?.items ?? hub.latest?.fights ?? []} showEvent={results !== null} />
      )}
      {results && <Pagination page={results.page} pageCount={results.pageCount} href={(p) => searchHref(name, filter, p)} />}
    </>
  );
}

function BrowserSkeleton() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading fights">
      <div className="h-12 w-2/3 bg-graphite" />
      <div className="mt-6 h-11 w-1/2 bg-graphite-2" />
      <div className="mt-6 h-[60rem] bg-graphite-2" />
    </div>
  );
}

export default async function FightsPage({ searchParams }: PageProps<"/fights">) {
  const hub = await getFightsHub();
  if (!hub.latest) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <EmptyState title="Fight breakdowns are on the way">The first cards land here soon.</EmptyState>
      </div>
    );
  }
  const [latestYear, ...olderYears] = yearsOf(hub.events);
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-9 px-4 py-12 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <div>
            <h1 className="headline text-5xl sm:text-7xl xl:text-[5.5rem]">Every UFC fight since {firstYear(hub.events)}, round by round</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              See the official scorecards next to our AI judge, and find the round that decided the fight. Our AI judge starts in November
              2000, when the UFC first used the Unified Rules, the ones judges still follow.
            </p>
          </div>
          {hub.agreement.decisions > 0 && (
            <div>
              <p className="headline text-6xl text-lime sm:text-7xl">
                {hub.agreement.sameWinner.toLocaleString("en-US")} of {hub.agreement.decisions.toLocaleString("en-US")}
              </p>
              <p className="mt-2.5">decisions where our AI judge picked the same winner as the official judges.</p>
              <p className="mt-1.5 text-sm text-muted">
                UFC events through {formatDay(hub.latest.event.date)}. It learned from official scorecards from 2013 to June 2026, so it had
                already seen most of these fights.
              </p>
            </div>
          )}
        </div>
      </header>

      {hub.disagreements.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
          <h2 className="headline text-4xl sm:text-5xl">Where it saw a different winner</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {hub.disagreements.map((fight) => (
              <li key={fight.id}>
                <Link href={paths.fight(fight.event.slug, fight.slug)} className="group block h-full border border-line bg-graphite-2 p-6">
                  <FightThumbs fighters={[fight.fighters.a, fight.fighters.b]} className="w-20" />
                  <span className="mt-5 block text-sm text-muted">
                    {fight.event.name}, {formatDay(fight.event.date)}
                  </span>
                  <span className="headline mt-2 block text-3xl group-hover:text-lime">{story.matchup(fight)}</span>
                  <span className="mt-4 block text-[0.95rem] text-muted">
                    Official: <b className="text-bone">{story.resultLine(fight)}</b>
                  </span>
                  <span className="mt-1 block text-[0.95rem] text-muted">
                    Our AI judge: <b className="text-lime">{story.aiLine(fight)}</b>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6" aria-label="Browse fights">
        <Suspense fallback={<BrowserSkeleton />}>
          <Browser hub={hub} searchParams={searchParams} />
        </Suspense>
      </section>

      {latestYear && (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
          <SectionHeading>{latestYear} events</SectionHeading>
          <EventList events={hub.events.filter((event) => event.date.startsWith(latestYear))} />
          {olderYears.length > 0 && (
            <>
              <h3 className="headline mt-12 mb-5 text-3xl">Earlier years</h3>
              <YearLinks years={olderYears} />
            </>
          )}
        </section>
      )}
    </>
  );
}
