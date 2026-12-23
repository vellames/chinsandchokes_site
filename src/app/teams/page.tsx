import type { Metadata } from 'next';
import Link from 'next/link';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { GroupIndex } from '@/components/organisms/group-index/group-index';
import { FoldedTable } from '@/components/organisms/standings-table/standings-table';
import { getGroupTables, group } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

export const metadata: Metadata = {
  title: 'MMA teams ranked by their UFC fighters',
  description:
    'Which gym has the best UFC fighters right now? Every team ranked by our Elo, with a page for each one.',
  alternates: { canonical: paths.teams() },
};

const FIRST = 15;

export default async function TeamsPage() {
  const { asOf, today, all } = await getGroupTables('team');
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <Link href={paths.rankings()} className="link">
        All rankings
      </Link>
      <h1 className="headline mt-4 text-4xl sm:text-6xl">Rankings by team</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        Which gym has the best UFC fighters right now. Open one to see who trains there.
        {asOf && ` Fights through ${formatDay(asOf)}.`}
      </p>
      {today.length === 0 ? (
        <div className="mt-10">
          <EmptyState title="The table is on the way">
            It shows up here after the first ratings update.
          </EmptyState>
        </div>
      ) : (
        <section className="mt-12 max-w-3xl">
          <h2 className="title">Today</h2>
          <p className="mt-2 mb-5 text-muted">
            Each fighter in our top {group.TOP} of a division earns points: {group.pointsFor(1)} for
            No. 1, {group.pointsFor(2)} for No. 2, down to 1 for No. {group.TOP}. A team needs at
            least {group.TEAM_IN_TABLE} of them to be here.
          </p>
          <FoldedTable
            unit="points"
            first={FIRST}
            rows={today.map(({ slug, name, place, points, top }) => ({
              href: paths.team(slug),
              name,
              place,
              value: points,
              note: `${top.length} in the top ${group.TOP}: ${top
                .slice(0, 3)
                .map((f) => f.fighter.name)
                .join(', ')}${top.length > 3 ? ` and ${top.length - 3} more` : ''}`,
            }))}
          />
          <p className="mt-6 text-sm text-muted">
            There&apos;s no all-time table: for many old fights we don&apos;t know where the fighter
            trained, so it wouldn&apos;t be fair. Open a team to see its record in the fights we
            know.
          </p>
        </section>
      )}
      <GroupIndex
        title="Every team with three or more fighters"
        items={all.map(({ slug, name, size }) => ({ href: paths.team(slug), name, size }))}
      />
    </div>
  );
}
