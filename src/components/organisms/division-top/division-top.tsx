import Link from 'next/link';
import { type RankingTable } from '@/modules/fights';
import { paths } from '@/lib/site';
import { RankingList } from '@/components/organisms/ranking-list/ranking-list';

/** The top of one division under its name, with a link to the whole ranking. */
export function DivisionTop({ table, top }: { table: RankingTable; top: number }) {
  const [first, second] = table.fighters;
  return (
    <section className="min-w-0">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="headline text-3xl">{table.name}</h3>
        <Link
          href={paths.ranking(table.slug)}
          aria-label={`Full ${table.name} ranking`}
          className="py-1 link"
        >
          All
        </Link>
      </div>
      <RankingList fighters={table.fighters.slice(0, top)} />
      {first && second && (
        <p className="mt-2 text-sm text-muted">
          No. 1 leads by <b className="text-ink">{first.elo - second.elo}</b>
        </p>
      )}
    </section>
  );
}
