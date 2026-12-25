import { Link } from '@/components/atoms/link/link';
import { divisionName, type EloTrails, type RankedFighter, rating } from '@/modules/fights';
import { paths } from '@/lib/site';
import { useLocale, useT } from '@/i18n/server';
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
  const { common, rankingList: t } = useT().fightParts;
  const locale = useLocale();
  const columns = `grid grid-cols-[2rem_auto_1fr_auto] gap-x-3 px-1 sm:px-2 ${wide ? 'md:grid-cols-[2rem_2.5rem_1fr_11rem_6rem_4.5rem]' : ''} ${trails ? 'sm:grid-cols-[2rem_2.5rem_1fr_4rem_6rem_4.5rem]' : ''}`;
  return (
    <div className="card">
      <div aria-hidden="true" className={`kicker py-2.5 text-sm text-muted ${columns}`}>
        <span className="col-span-3">{t.ourRanking}</span>
        {wide && <span className="hidden md:block">{t.ufcRanking}</span>}
        {wide && <span className="hidden text-right md:block">{t.lastFight}</span>}
        {trails && (
          <span className="col-span-2 hidden text-right sm:block">{t.lastFightAndYears}</span>
        )}
        <span className="text-right">{common.ourElo}</span>
      </div>
      <ol>
        {fighters.map(
          ({ fighter, elo, division, divisionRank, poundForPoundRank, lastFight, official }) => {
            const change = lastFight && rating.difference(lastFight.change);
            const place = rating.officialLine(official, division, locale) ?? t.notInTop;
            return (
              <li key={fighter.slug} className="border-t border-line">
                <Link
                  href={paths.fighter(fighter.slug)}
                  className={`group min-h-16 items-center py-2.5 -outline-offset-2 hover:bg-fill ${columns}`}
                >
                  <span className="num text-center">
                    {showDivision ? poundForPoundRank : divisionRank}
                  </span>
                  <FighterThumb fighter={fighter} />
                  <span className="min-w-0">
                    <span className="block text-[1.0625rem] font-bold group-hover:underline">
                      {fighter.name}
                    </span>
                    {showDivision && (
                      <span className="block text-sm text-muted">
                        {common.rankAt(divisionRank, divisionName(division, locale))}
                      </span>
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
                  <span className="num text-right">{elo}</span>
                </Link>
              </li>
            );
          },
        )}
      </ol>
    </div>
  );
}
