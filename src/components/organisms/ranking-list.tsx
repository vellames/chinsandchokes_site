import Link from "next/link";
import { type RankedFighter, rating } from "@/modules/fights";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";
import { ChampionBadge } from "../atoms/champion-badge";
import { FighterThumb } from "../atoms/fighter-thumb";

/**
 * Rank, name, place in the UFC's own ranking, what the last fight did, and Elo. `showDivision` for the pound for
 * pound lists. `wide` gives the UFC place its own column when the list has the room.
 */
export function RankingList({ fighters, showDivision = false, wide = false }: { fighters: readonly RankedFighter[]; showDivision?: boolean; wide?: boolean }) {
  const columns = wide ? "grid-cols-[1.75rem_auto_1fr_auto] md:grid-cols-[1.75rem_2.75rem_1fr_11rem_7rem_4rem]" : "grid-cols-[1.75rem_auto_1fr_auto]";
  return (
    <>
      {wide && (
        <div aria-hidden="true" className={`hidden gap-x-3 pb-2 text-sm text-muted md:grid ${columns}`}>
          <span className="col-span-3">Our ranking</span>
          <span>UFC ranking</span>
          <span className="text-right">Last fight</span>
          <span className="text-right">Elo</span>
        </div>
      )}
      <ol className="border-t border-line">
        {fighters.map(({ fighter, elo, division, divisionRank, poundForPoundRank, lastFight, official }) => {
          const change = lastFight && rating.difference(lastFight.change);
          const place = rating.officialLine(official, division);
          return (
            <li key={fighter.slug} className="border-b border-line">
              <Link href={paths.fighter(fighter.slug)} className={`group grid items-center gap-x-3 py-3 ${columns}`}>
                <span className="headline text-2xl text-muted">{showDivision ? poundForPoundRank : divisionRank}</span>
                <FighterThumb shortName={fighter.shortName} className="w-11" />
                <span className="min-w-0">
                  <span className="headline block text-2xl text-bone group-hover:text-lime">
                    {fighter.name} {rating.isChampion(official) && <ChampionBadge className="ml-1 -translate-y-0.5" />}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {showDivision ? `No. ${divisionRank} at ${division}` : wide && lastFight ? `Last fight ${formatDay(lastFight.date)}` : null}
                    <span className={wide ? "block md:hidden" : "block"}>{place ?? "Not in the UFC top 15"}</span>
                  </span>
                </span>
                {wide && <span className={`hidden text-[0.95rem] md:block ${place ? "" : "text-muted"}`}>{place ?? "Not in the top 15"}</span>}
                {wide && <span className="hidden text-right text-[0.95rem] text-muted tabular-nums md:block">{change !== null && rating.signed(change)}</span>}
                <span className="text-right">
                  <span className="headline block text-2xl">{elo}</span>
                  {change !== null && <span className={`mt-1 block text-sm text-muted ${wide ? "md:hidden" : ""}`}>{rating.signed(change)} last fight</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
