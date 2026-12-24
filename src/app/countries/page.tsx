import type { Metadata } from 'next';
import Link from 'next/link';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { GroupIndex } from '@/components/organisms/group-index/group-index';
import { FoldedTable } from '@/components/organisms/standings-table/standings-table';
import { getGroupTables, group } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

export const metadata: Metadata = {
  title: 'UFC rankings by country: today and all time',
  description:
    'Which country has the best UFC fighters? Every country ranked by our Elo, today and in UFC history.',
  alternates: { canonical: paths.countries() },
};

const FIRST = 15;

export default async function CountriesPage() {
  const { asOf, today, ever, all } = await getGroupTables('country');
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <Link href={paths.rankings()} className="link">
        All rankings
      </Link>
      <h1 className="headline mt-4 text-5xl sm:text-7xl">Rankings by country</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        Which country has the best UFC fighters, today and in history. Open one to see its fighters.
        {asOf && ` Fights through ${formatDay(asOf)}.`}
      </p>
      {today.length === 0 ? (
        <div className="mt-10">
          <EmptyState title="The table is on the way">
            It shows up here after the first ratings update.
          </EmptyState>
        </div>
      ) : (
        <div className="mt-12 grid items-start gap-x-14 gap-y-14 lg:grid-cols-2">
          <section>
            <h2 className="title">Today</h2>
            <p className="mt-2 mb-5 text-muted">
              Each fighter in our top {group.TOP} of a division earns points: {group.pointsFor(1)}{' '}
              for No. 1, {group.pointsFor(2)} for No. 2, down to 1 for No. {group.TOP}.
            </p>
            <FoldedTable
              flags
              unit="points"
              first={FIRST}
              rows={today.map(({ slug, name, place, points, top }) => ({
                href: paths.country(slug),
                name,
                place,
                value: points,
                note: `${top.length} in the top ${group.TOP}. Best: ${top[0]?.fighter.name}, No. ${top[0]?.divisionRank} at ${top[0]?.division}`,
              }))}
            />
          </section>
          <section>
            <h2 className="title">All time</h2>
            <p className="mt-2 mb-5 text-muted">
              How many of the {group.BEST_MEN} best men and {group.BEST_WOMEN} best women in UFC
              history each country has, by the highest Elo they reached.
            </p>
            <FoldedTable
              flags
              unit="of the best"
              first={FIRST}
              rows={ever.map(({ slug, name, place, best }) => ({
                href: paths.country(slug),
                name,
                place,
                value: best.length,
                note: best
                  .slice(0, 3)
                  .map((f) => f.name)
                  .join(', '),
              }))}
            />
          </section>
        </div>
      )}
      <p className="mt-6 max-w-2xl text-sm text-muted">
        England, Scotland, Wales and Northern Ireland count as the United Kingdom, because our data
        doesn&apos;t always tell them apart. The country is the one each fighter is listed under
        today.
      </p>
      <GroupIndex
        title="Every country"
        items={all.map(({ slug, name, size }) => ({ href: paths.country(slug), name, size }))}
      />
    </div>
  );
}
