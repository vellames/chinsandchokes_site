import { Link } from '@/components/atoms/link/link';
import { divisionName, type FighterRef, type RankedFighter, rating } from '@/modules/fights';
import { useLocale, useT } from '@/i18n/server';
import { paths } from '@/lib/site';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';

export interface NamedFighter extends FighterRef {
  readonly ranked: RankedFighter | null;
}

/** The fighters a story talks about, one tap away from their record and Elo. */
export function NamedFighters({ fighters }: { fighters: readonly NamedFighter[] }) {
  const { namedFighters: t, shared } = useT().profileParts;
  const locale = useLocale();
  if (fighters.length === 0) return null;
  return (
    <aside className="mt-12">
      <h2 className="subtitle">{t.title(fighters.length)}</h2>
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
                    ? t.ranked(
                        ranked.divisionRank,
                        divisionName(ranked.division, locale),
                        rating.isChampion(ranked.official),
                      )
                    : t.unranked}
                </span>
              </span>
              {ranked && (
                <span className="shrink-0 text-right">
                  <span className="block num">{ranked.elo}</span>
                  <span className="text-sm text-muted">{shared.ourElo}</span>
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
