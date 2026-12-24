import Link from 'next/link';
import { type RankingTable, rating } from '@/modules/fights';
import { paths } from '@/lib/site';

/** The top of one division in a narrow block: place, name, the UFC's own place and our Elo. */
export function DivisionTop({ table, top }: { table: RankingTable; top: number }) {
  const [first, second] = table.fighters;
  return (
    <section className="min-w-0">
      <div className="flex items-baseline justify-between gap-3 border-t-[3px] border-ink pt-2.5 pb-1.5">
        <h3 className="headline text-2xl">{table.name}</h3>
        <Link
          href={paths.ranking(table.slug)}
          aria-label={`Full ${table.name} ranking`}
          className="py-1 text-sm link"
        >
          All
        </Link>
      </div>
      <ol>
        {table.fighters.slice(0, top).map(({ fighter, elo, division, divisionRank, official }) => (
          <li key={fighter.slug} className="border-b border-line">
            <Link
              href={paths.fighter(fighter.slug)}
              className="group flex min-h-11 items-baseline gap-2.5 py-2 -outline-offset-2 hover:bg-fill"
            >
              <span className="num w-5 text-xl text-muted">{divisionRank}</span>
              <span className="min-w-0 flex-1">
                <span
                  className={`block ${divisionRank === 1 ? 'font-bold' : 'font-medium'} group-hover:underline`}
                >
                  {fighter.name}
                </span>
                <span className="block text-sm text-muted">
                  {rating.officialLine(official, division)}
                </span>
              </span>
              <span className="num text-[1.375rem]">{elo}</span>
            </Link>
          </li>
        ))}
      </ol>
      {first && second && (
        <p className="mt-2 text-sm text-muted">
          No. 1 leads by <b className="text-ink">{first.elo - second.elo}</b>
        </p>
      )}
    </section>
  );
}
