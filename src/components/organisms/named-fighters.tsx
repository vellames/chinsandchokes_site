import Link from "next/link";
import { type RankedFighter, rating } from "@/modules/fights";
import { paths } from "@/lib/site";
import { FighterThumb } from "../atoms/fighter-thumb";

export interface NamedFighter {
  readonly slug: string;
  readonly name: string;
  readonly shortName: string;
  readonly country: string | null;
  readonly ranked: RankedFighter | null;
}

/** The fighters a story talks about, one tap away from their record and Elo. */
export function NamedFighters({ fighters }: { fighters: readonly NamedFighter[] }) {
  if (fighters.length === 0) return null;
  return (
    <aside className="mt-12">
      <h2 className="subtitle">{fighters.length === 1 ? "The fighter in this story" : "Fighters in this story"}</h2>
      <ul className="mt-3">
        {fighters.map(({ slug, name, shortName, country, ranked }) => (
          <li key={slug} className="-mb-px border-b border-line">
            <Link href={paths.fighter(slug)} className="group flex min-h-14 items-center gap-3.5 px-4 py-2.5 -outline-offset-2 hover:bg-fill">
              <FighterThumb fighter={{ name, shortName, country }} />
              <span className="min-w-0 grow">
                <span className="block font-semibold group-hover:underline">
                  {name}
                </span>
                <span className="text-sm text-muted">{ranked ? [rating.isChampion(ranked.official) && "UFC champion", `No. ${ranked.divisionRank} at ${ranked.division} in our ranking`].filter(Boolean).join(". ") : "Record and every fight"}</span>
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
