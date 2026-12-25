import { Link } from '@/components/atoms/link/link';
import { divisionName, type RankingTable } from '@/modules/fights';
import { rich } from '@/i18n/rich';
import { useLocale, useT } from '@/i18n/server';
import { paths } from '@/lib/site';
import { RankingList } from '@/components/organisms/ranking-list/ranking-list';

/** The top of one division under its name, with a link to the whole ranking. */
export function DivisionTop({ table, top }: { table: RankingTable; top: number }) {
  const t = useT().fightParts.divisionTop;
  const name = divisionName(table.name, useLocale());
  const [first, second] = table.fighters;
  return (
    <section className="min-w-0">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="headline text-3xl">{name}</h3>
        <Link
          href={paths.ranking(table.slug)}
          aria-label={t.fullRanking(name)}
          className="py-1 link"
        >
          {t.all}
        </Link>
      </div>
      <RankingList fighters={table.fighters.slice(0, top)} />
      {first && second && (
        <p className="mt-2 text-sm text-muted">
          {rich(t.leadsBy(first.elo - second.elo), {
            b: (points) => <b className="text-ink">{points}</b>,
          })}
        </p>
      )}
    </section>
  );
}
