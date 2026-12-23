"use client";

import Link from "next/link";
import { useState } from "react";
import { ticks } from "@/lib/chart";
import { paths } from "@/lib/site";
import { ChampionBadge } from "../atoms/champion-badge";

export interface EloLeader {
  readonly slug: string;
  readonly name: string;
  readonly division: string;
  readonly champion: boolean;
  readonly elo: number;
  readonly points: readonly { readonly date: string; readonly elo: number }[];
}

/** The careers of the top fighters on one chart. Picking a name brings its line forward. */
export function EloLeaders({ leaders }: { leaders: readonly EloLeader[] }) {
  const [picked, setPicked] = useState(0);
  const all = leaders.flatMap((l) => l.points);
  if (all.length === 0) return null;
  const time = (date: string) => Date.parse(date);
  const [from, to] = [Math.min(...all.map((p) => time(p.date))), Math.max(...all.map((p) => time(p.date)))];
  const grid = ticks(Math.min(...all.map((p) => p.elo)), Math.max(...all.map((p) => p.elo)));
  const [low = 0, high = 1] = [grid[0], grid.at(-1)];
  const x = (t: number) => (100 * (t - from)) / (to - from || 1);
  const y = (elo: number) => (100 * (high - elo)) / (high - low || 1);
  const [firstYear, lastYear] = [new Date(from).getUTCFullYear() + 1, new Date(to).getUTCFullYear()];
  const every = Math.max(1, Math.ceil((lastYear - firstYear) / 5));
  const years = Array.from({ length: Math.floor((lastYear - firstYear) / every) + 1 }, (_, i) => firstYear + i * every);
  const front = leaders[picked];
  const end = front?.points.at(-1);
  // The picked line is drawn last, over the others.
  const lines = leaders.map((leader, i) => ({ leader, on: i === picked })).sort((p, q) => Number(p.on) - Number(q.on));

  return (
    <div>
      <div className="relative mr-1.5 h-60 sm:h-80" role="img" aria-label={`Elo after each UFC fight for ${leaders.map((l) => l.name).join(", ")}`}>
        {grid.map((value) => (
          <div key={value} className="absolute inset-x-0 border-t border-line" style={{ top: `${y(value)}%` }}>
            <span className="absolute bottom-0.5 left-0 text-[0.8rem] text-muted">{value}</span>
          </div>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
          {lines.map(({ leader, on }) => (
            <polyline
              key={leader.slug}
              points={leader.points.map((p) => `${x(time(p.date))},${y(p.elo)}`).join(" ")}
              className={`fill-none ${on ? "stroke-lime stroke-[3.5]" : "stroke-muted/50 stroke-[1.5]"}`}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        {front && end && (
          <>
            <span className="absolute size-3 -translate-1/2 rounded-full bg-lime" style={{ left: `${x(time(end.date))}%`, top: `${y(end.elo)}%` }} />
            <span
              className="headline absolute -translate-x-[88%] -translate-y-[150%] bg-charcoal/80 px-1 text-3xl text-lime"
              style={{ left: `${x(time(end.date))}%`, top: `${y(end.elo)}%` }}
            >
              {front.elo}
            </span>
          </>
        )}
      </div>
      <div className="relative mt-1.5 mr-1.5 h-5 text-[0.8rem] text-muted" aria-hidden="true">
        {years.map((year) => (
          <span key={year} className="absolute -translate-x-1/2" style={{ left: `${x(Date.UTC(year, 0, 1))}%` }}>
            {year}
          </span>
        ))}
      </div>
      <ol className="mt-3 border-b border-line">
        {leaders.map((leader, i) => (
          <li key={leader.slug} className="border-t border-line">
            <button
              type="button"
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
              className={`grid min-h-12 w-full cursor-pointer grid-cols-[1.75rem_1fr_auto] items-center gap-x-2 text-left hover:text-lime sm:grid-cols-[1.75rem_1fr_auto_4rem] ${i === picked ? "text-lime" : "text-bone"}`}
            >
              <span className="headline text-2xl text-muted">{i + 1}</span>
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
