import type { Metadata } from 'next';
import { Link } from '@/components/atoms/link/link';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { GroupIndex } from '@/components/organisms/group-index/group-index';
import { FoldedTable } from '@/components/organisms/standings-table/standings-table';
import { divisionName, getGroupTables, group } from '@/modules/fights';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { countryName } from '@/lib/flags';
import { paths } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await getT()).groups.countries.meta,
    alternates: await pageAlternates(paths.countries()),
  };
}

const FIRST = 15;

export default async function CountriesPage() {
  const { asOf, today, ever, all } = await getGroupTables('country');
  const shared = (await getT()).groups;
  const t = shared.countries;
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
        <div className="mt-12 grid items-start gap-x-14 gap-y-14 lg:grid-cols-2">
          <section>
            <h2 className="title">{shared.today}</h2>
            <p className="mt-2 mb-5 text-muted">
              {t.earns(group.TOP, group.pointsFor(1), group.pointsFor(2))}
            </p>
            <FoldedTable
              flags
              unit={shared.points}
              first={FIRST}
              rows={today.map(({ slug, name, place, points, top: [best, ...others] }) => ({
                href: paths.country(slug),
                name,
                place,
                value: points,
                note: best
                  ? t.best(
                      others.length + 1,
                      group.TOP,
                      best.fighter.name,
                      best.divisionRank,
                      divisionName(best.division, locale),
                    )
                  : '',
              }))}
            />
          </section>
          <section>
            <h2 className="title">{t.ever.title}</h2>
            <p className="mt-2 mb-5 text-muted">{t.ever.text(group.BEST_MEN, group.BEST_WOMEN)}</p>
            <FoldedTable
              flags
              unit={t.ever.unit}
              first={FIRST}
              rows={ever.map(({ slug, name, place, best }) => ({
                href: paths.country(slug),
                name,
                place,
                value: best.length,
                note: shared.names(best.slice(0, 3).map((f) => f.name)),
              }))}
            />
          </section>
        </div>
      )}
      <p className="mt-6 max-w-2xl text-sm text-muted">{t.note}</p>
      <GroupIndex
        title={t.all}
        items={all.map(({ slug, name, size }) => ({
          href: paths.country(slug),
          name: countryName(name, locale),
          size,
        }))}
      />
    </div>
  );
}
