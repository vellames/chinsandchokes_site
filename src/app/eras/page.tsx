import type { Metadata } from 'next';
import Link from 'next/link';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { EraStrip } from '@/components/molecules/era-strip/era-strip';
import { type DivisionEras, eras as era, getEras, rating } from '@/modules/fights';
import { paths } from '@/lib/site';

export const metadata: Metadata = {
  title: 'UFC eras by Elo: who ruled each division, year by year',
  description:
    'The No. 1 of our Elo at the end of every year, next to who had won the last title fight. See who stayed on top the longest in each UFC division.',
  alternates: { canonical: paths.eras() },
};

const COLUMNS = 'lg:grid-cols-[11rem_15rem_minmax(0,1fr)_15rem]';

/** "2 years in a row, since 2025", or that the division has had no fights lately. */
function standing({ years, reigns }: DivisionEras, latest: number) {
  const last = years.at(-1)?.year;
  const now = reigns.at(-1);
  if (!now || last === undefined) return null;
  if (last < latest) return `Last year with fights: ${last}`;
  return now.years === 1 ? `New in ${now.from}` : `${now.years} years in a row, since ${now.from}`;
}

function Divisions({
  title,
  divisions,
  from,
  to,
}: {
  title: string;
  divisions: readonly DivisionEras[];
  from: number;
  to: number;
}) {
  if (divisions.length === 0) return null;
  return (
    <section>
      <h2 className="title mb-4">{title}</h2>
      <div className="card">
        <div
          aria-hidden="true"
          className={`hidden gap-x-6 border-b border-line py-2.5 text-sm text-muted lg:grid ${COLUMNS}`}
        >
          <span>Division</span>
          <span>Our No. 1 now</span>
          <span className="flex justify-between tabular-nums">
            <span>{from}</span>
            <span>{to}</span>
          </span>
          <span>Longest era</span>
        </div>
        <ul>
          {divisions.map((division) => {
            const { slug, name, reigns, eras } = division;
            const now = reigns.at(-1);
            const longest = eras.reduce<(typeof eras)[number] | null>(
              (best, e) => (best && best.years >= e.years ? best : e),
              null,
            );
            return (
              <li key={slug} className="-mb-px border-b border-line">
                <Link
                  href={paths.era(slug)}
                  className={`group grid grid-cols-2 items-center gap-x-6 gap-y-3 py-3.5 -outline-offset-2 hover:bg-fill ${COLUMNS}`}
                >
                  <span className="headline text-2xl group-hover:underline max-lg:col-span-2">
                    {name}
                  </span>
                  {now && (
                    <span className="flex items-center gap-3">
                      <FighterThumb fighter={now.fighter} />
                      <span className="flex min-w-0 flex-col">
                        <span className="text-sm text-muted lg:hidden">Our No. 1 now</span>
                        <span className="font-bold">{now.fighter.name}</span>
                        <span className="text-sm text-muted">{standing(division, to)}</span>
                      </span>
                    </span>
                  )}
                  <EraStrip
                    division={division}
                    from={from}
                    to={to}
                    className="max-lg:order-last max-lg:col-span-2"
                  />
                  <span className="flex flex-col">
                    <span className="text-sm text-muted lg:hidden">Longest era</span>
                    {longest ? (
                      <>
                        <span className="font-bold">{longest.fighter.name}</span>
                        <span className="text-sm text-muted">
                          {longest.years} years, {longest.from} to {longest.to}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-bold">No era yet</span>
                        <span className="text-sm text-muted">
                          Nobody has held it for {era.ERA_YEARS} years
                        </span>
                      </>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default async function ErasPage() {
  const eras = await getEras();
  const all = eras.flatMap((d) => d.years.map((y) => y.year));
  const from = Math.min(...all);
  const to = Math.max(...all);
  return (
    <>
      <header data-theme="dark" className="band">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-12">
          <p className="kicker text-lime">Eras · our Elo No. 1, year by year</p>
          <h1 className="headline mt-3 text-5xl sm:text-7xl">Who ruled each division?</h1>
          <dl className="mt-8 grid gap-x-8 gap-y-5 border-t-2 border-ink pt-5 sm:grid-cols-3">
            <div>
              <dt className="kicker">Our No. 1</dt>
              <dd className="mt-1.5 text-muted">
                The highest Elo in the division at the end of the year, among those who fought in
                the 18 months before.
              </dd>
            </div>
            <div>
              <dt className="kicker flex items-center gap-2.5">
                <span aria-hidden="true" className="h-3.5 w-7 bg-mark" />
                An era
              </dt>
              <dd className="mt-1.5 text-muted">
                The same No. 1 for {era.ERA_YEARS} years in a row or more. Lime on the timeline.
              </dd>
            </div>
            <div>
              <dt className="kicker flex items-center gap-2.5">
                <span aria-hidden="true" className="h-3.5 w-7 bg-edge" />
                No era
              </dt>
              <dd className="mt-1.5 text-muted">
                Years when the No. 1 changed hands before anyone held it for {era.ERA_YEARS}. Grey
                on the timeline.
              </dd>
            </div>
          </dl>
        </div>
      </header>
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 pt-12 sm:px-6">
        {eras.length === 0 ? (
          <p className="border-t border-line py-8 text-muted">
            The eras show up here after the first ratings update.
          </p>
        ) : (
          <>
            <Divisions
              title="Men"
              divisions={eras.filter((d) => !rating.isWomens(d.name))}
              from={from}
              to={to}
            />
            <Divisions
              title="Women"
              divisions={eras.filter((d) => rating.isWomens(d.name))}
              from={from}
              to={to}
            />
            <p className="max-w-3xl text-sm text-muted">
              A timeline starts in the first year the division had fights in our data. Pick a
              division to see each year, the Elo of the No. 1 and who had won the last title fight.
            </p>
          </>
        )}
      </div>
    </>
  );
}
