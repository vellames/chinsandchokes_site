import type { Metadata } from 'next';
import { Link } from '@/components/atoms/link/link';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { GroupIndex } from '@/components/organisms/group-index/group-index';
import { FoldedTable } from '@/components/organisms/standings-table/standings-table';
import { getGroupTables, group } from '@/modules/fights';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await getT()).groups.teams.meta, alternates: await pageAlternates(paths.teams()) };
}

const FIRST = 15;

export default async function TeamsPage() {
  const { asOf, today, all } = await getGroupTables('team');
  const shared = (await getT()).groups;
  const t = shared.teams;
  const locale = await getLocale();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <Link href={paths.rankings()} className="link">
        {shared.allRankings}
      </Link>
      <h1 className="headline mt-4 text-5xl sm:text-7xl">{t.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        {t.intro(asOf && formatDay(asOf, locale))}
      </p>
      {today.length === 0 ? (
        <div className="mt-10">
          <EmptyState title={shared.empty.title}>{shared.empty.text}</EmptyState>
        </div>
      ) : (
        <section className="mt-12 max-w-3xl">
          <h2 className="title">{shared.today}</h2>
          <p className="mt-2 mb-5 text-muted">
            {t.earns(group.TOP, group.pointsFor(1), group.pointsFor(2), group.TEAM_IN_TABLE)}
          </p>
          <FoldedTable
            unit={shared.points}
            first={FIRST}
            rows={today.map(({ slug, name, place, points, top }) => ({
              href: paths.team(slug),
              name,
              place,
              value: points,
              note: t.best(
                top.length,
                group.TOP,
                top.slice(0, 3).map((f) => f.fighter.name),
                top.length - 3,
              ),
            }))}
          />
          <p className="mt-6 text-sm text-muted">{t.noAllTime}</p>
        </section>
      )}
      <GroupIndex
        title={t.all}
        items={all.map(({ slug, name, size }) => ({ href: paths.team(slug), name, size }))}
      />
    </div>
  );
}
