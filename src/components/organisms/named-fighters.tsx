import Link from "next/link";
import { type RankedFighter, rating } from "@/modules/fights";
import { paths } from "@/lib/site";
import { ChampionBadge } from "../atoms/champion-badge";
import { FighterThumb } from "../atoms/fighter-thumb";

export interface NamedFighter {
  readonly slug: string;
  readonly name: string;
  readonly shortName: string;
  readonly ranked: RankedFighter | null;
}

/** The fighters a story talks about, one tap away from their record and Elo. */
export function NamedFighters({ fighters }: { fighters: readonly NamedFighter[] }) {
  if (fighters.length === 0) return null;
  return (
    <aside className="mt-12 border-t border-lime pt-5">
      <h2 className="headline text-3xl">{fighters.length === 1 ? "The fighter in this story" : "Fighters in this story"}</h2>
      <ul className="mt-3">
        {fighters.map(({ slug, name, shortName, ranked }) => (
          <li key={slug} className="border-b border-line">
            <Link href={paths.fighter(slug)} className="group flex min-h-14 items-center gap-3.5 py-2.5">
              <FighterThumb shortName={shortName} className="w-11" />
              <span className="min-w-0 grow">
                <span className="headline block text-2xl group-hover:text-lime">
                  {name} {ranked && rating.isChampion(ranked.official) && <ChampionBadge className="ml-1 -translate-y-0.5" />}
                </span>
                <span className="text-sm text-muted">{ranked ? `No. ${ranked.divisionRank} at ${ranked.division} in our ranking` : "Record and every fight"}</span>
              </span>
              {ranked && (
                <span className="shrink-0 text-right">
                  <span className="headline block text-2xl text-lime">{ranked.elo}</span>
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
