import Link from 'next/link';
import { type EloTrails, type RankedFighter, rating } from '@/modules/fights';
import { paths } from '@/lib/site';
import { EloChange } from '@/components/atoms/elo-change/elo-change';
import { Sparkline } from '@/components/atoms/sparkline/sparkline';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';

/**
 * Rank, name, place in the UFC's own ranking, and Elo. `showDivision` for the pound for pound lists.
 * `wide` gives the UFC place and the last fight their own columns when the list has the room.
 * `trails` adds the change of the last fight and the line of the last three years, from `sm` up.
 */
export function RankingList({
  fighters,
  showDivision = false,
  wide = false,
  trails,
}: {
  fighters: readonly RankedFighter[];
  showDivision?: boolean;
  wide?: boolean;
  trails?: EloTrails;
}) {
  const columns = `grid grid-cols-[1.5rem_auto_1fr_auto] gap-x-3 px-4 ${wide ? 'md:grid-cols-[1.5rem_2.5rem_1fr_11rem_6rem_4rem]' : ''} ${trails ? 'sm:grid-cols-[1.5rem_2.5rem_1fr_3rem_6rem_4rem]' : ''}`;
  return (
    <div className="card">
      <div aria-hidden="true" className={`py-3 text-sm text-muted ${columns}`}>
        <span className="col-span-3">Our ranking</span>
        {wide && <span className="hidden md:block">UFC ranking</span>}
        {wide && <span className="hidden text-right md:block">Last fight</span>}
        {trails && (
          <span className="col-span-2 hidden text-right sm:block">Last fight, last 3 years</span>
        )}
        <span className="text-right">Our Elo</span>
      </div>
      <ol>
        {fighters.map(
          ({ fighter, elo, division, divisionRank, poundForPoundRank, lastFight, official }) => {
            const change = lastFight && rating.difference(lastFight.change);
            const place = rating.officialLine(official, division) ?? 'Not in the UFC top 15';
            return (
              <li key={fighter.slug} className="border-t border-line">
                <Link
                  href={paths.fighter(fighter.slug)}
                  className={`group min-h-16 items-center py-2.5 -outline-offset-2 hover:bg-fill ${columns}`}
                >
                  <span className="text-right text-muted tabular-nums">
                    {showDivision ? poundForPoundRank : divisionRank}
                  </span>
                  <FighterThumb fighter={fighter} />
                  <span className="min-w-0">
                    <span className="block font-semibold group-hover:underline">
                      {fighter.name}
                    </span>
                    {showDivision && (
                      <span className="block text-sm text-muted">{`No. ${divisionRank} at ${division}`}</span>
                    )}
                    <span className={`block text-sm text-muted ${wide ? 'md:hidden' : ''}`}>
                      {place}
                    </span>
                  </span>
                  {wide && <span className="hidden text-muted md:block">{place}</span>}
                  {wide && (
                    <span className="hidden text-right text-muted tabular-nums md:block">
                      {change !== null && rating.signed(change)}
                    </span>
                  )}
                  {trails && (
                    <span className="hidden text-right sm:block">
                      {change !== null && <EloChange change={change} />}
                    </span>
                  )}
                  {trails && (
                    <span className="hidden text-muted sm:block">
                      <Sparkline values={trails[fighter.slug] ?? []} />
                    </span>
                  )}
                  <span className="text-right text-lg font-bold tabular-nums">{elo}</span>
                </Link>
              </li>
            );
          },
        )}
      </ol>
    </div>
  );
}
