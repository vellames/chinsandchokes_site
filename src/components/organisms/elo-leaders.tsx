"use client";

import Link from "next/link";
import { useState } from "react";
import { paths } from "@/lib/site";
import { ChampionBadge } from "../atoms/champion-badge";
import { FighterThumb } from "../atoms/fighter-thumb";
import { EloLines } from "../molecules/elo-lines";

export interface EloLeader {
  readonly slug: string;
  readonly name: string;
  readonly shortName: string;
  readonly division: string;
  readonly champion: boolean;
  readonly elo: number;
  readonly points: readonly { readonly date: string; readonly elo: number }[];
}

/** The careers of the top fighters on one chart. Picking a name brings its line forward. */
export function EloLeaders({ leaders }: { leaders: readonly EloLeader[] }) {
  const [picked, setPicked] = useState(0);
  const front = leaders[picked];
  if (leaders.every((l) => l.points.length === 0)) return null;

  return (
    <div>
      <EloLines
        label={`Elo after each UFC fight for ${leaders.map((l) => l.name).join(", ")}`}
        lines={leaders.map((leader, i) => ({
          key: leader.slug,
          points: leader.points,
          tone: i === picked ? "lime" : "dim",
          end: i === picked ? leader.elo : undefined,
        }))}
      />
      <ol className="mt-3 border-b border-line">
        {leaders.map((leader, i) => (
          <li key={leader.slug} className="border-t border-line">
            <button
              type="button"
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
              className={`grid w-full cursor-pointer grid-cols-[1.5rem_auto_1fr_auto] items-center gap-x-3 py-1.5 text-left hover:text-lime sm:grid-cols-[1.5rem_auto_1fr_auto_4rem] ${i === picked ? "text-lime" : "text-bone"}`}
            >
              <span className="headline text-2xl text-muted">{i + 1}</span>
              <FighterThumb shortName={leader.shortName} />
              <span className="headline text-2xl">
                {leader.name} {leader.champion && <ChampionBadge className="ml-1 -translate-y-0.5" />}
              </span>
              <span className="hidden text-sm text-muted sm:block">{leader.division}</span>
              <span className="headline text-right text-2xl">{leader.elo}</span>
            </button>
          </li>
        ))}
      </ol>
      {front && (
        <Link
          href={paths.fighter(front.slug)}
          className="mt-1 mr-7 inline-flex min-h-11 items-center font-semibold text-lime underline-offset-4 hover:underline"
        >
          {front.name}, fight by fight
        </Link>
      )}
    </div>
  );
}
