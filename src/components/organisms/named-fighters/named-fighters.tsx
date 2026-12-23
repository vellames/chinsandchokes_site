import Link from 'next/link';
import { type FighterRef, type RankedFighter, rating } from '@/modules/fights';
import { paths } from '@/lib/site';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';

export interface NamedFighter extends FighterRef {
  readonly ranked: RankedFighter | null;
}

/** The fighters a story talks about, one tap away from their record and Elo. */
export function NamedFighters({ fighters }: { fighters: readonly NamedFighter[] }) {
  if (fighters.length === 0) return null;
  return (
    <aside className="mt-12">
      <h2 className="subtitle">
        {fighters.length === 1 ? 'The fighter in this story' : 'Fighters in this story'}
      </h2>
      <ul className="mt-3">
        {fighters.map(({ ranked, ...fighter }) => (
          <li key={fighter.slug} className="-mb-px border-b border-line">
            <Link
              href={paths.fighter(fighter.slug)}
              className="group flex min-h-14 items-center gap-3.5 px-4 py-2.5 -outline-offset-2 hover:bg-fill"
            >
              <FighterThumb fighter={fighter} />
              <span className="min-w-0 grow">
                <span className="block font-semibold group-hover:underline">{fighter.name}</span>
                <span className="text-sm text-muted">
                  {ranked
                    ? [
                        rating.isChampion(ranked.official) && 'UFC champion',
                        `No. ${ranked.divisionRank} at ${ranked.division} in our ranking`,
                      ]
                        .filter(Boolean)
                        .join('. ')
                    : 'Record and every fight'}
                </span>
              </span>
              {ranked && (
                <span className="shrink-0 text-right">
                  <span className="block text-lg font-bold tabular-nums">{ranked.elo}</span>
                  <span className="text-sm text-muted">our Elo</span>
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
