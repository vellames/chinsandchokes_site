import Link from "next/link";
import { type Corner, type FightSummary, type OfficialRank, rating, scoring, story } from "@/modules/fights";
import { paths } from "@/lib/site";
import { ChampionBadge } from "../atoms/champion-badge";
import { FighterThumb } from "../atoms/fighter-thumb";
import { EloChange } from "../atoms/elo-change";

/** What a card did to the Elo of both fighters in each fight, on one shared scale. The dot is where each one ended. */
export function EloMoves({ fights, official }: { fights: readonly FightSummary[]; official: ReadonlyMap<string, readonly OfficialRank[]> }) {
  const numbers = fights.flatMap((f) => [f.elo?.sides.a, f.elo?.sides.b].flatMap((s) => (s ? [s.before, s.after] : [])));
  const [min, max] = [Math.min(...numbers), Math.max(...numbers)];
  const at = (elo: number) => 2 + (96 * (elo - min)) / (max - min || 1);

  const line = (fight: FightSummary, corner: Corner) => {
    const side = fight.elo?.sides[corner];
    if (!side) return null;
    const won = fight.winner === corner;
    const { before, after } = side;
    const color = won ? "bg-lime" : "bg-bone";
    return (
      <div key={corner} className="grid grid-cols-[1fr_auto_3.25rem] items-center gap-x-4 gap-y-1 py-1.5 md:grid-cols-[19rem_1fr_7.5rem_3.25rem]">
        <span className="flex min-w-0 items-center gap-3">
          <FighterThumb shortName={fight.fighters[corner].shortName} />
          <span className={`headline min-w-0 text-2xl ${won ? "text-lime" : "text-bone"}`}>
            {fight.fighters[corner].name} {rating.isChampion(official.get(fight.fighters[corner].slug) ?? []) && <ChampionBadge className="ml-1 -translate-y-0.5" />}
          </span>
        </span>
        <span aria-hidden="true" className="relative order-last col-span-3 h-4 md:order-none md:col-span-1">
          <span className="absolute inset-x-0 top-1/2 border-t border-line" />
          <span className={`absolute top-1/2 h-1 -translate-y-1/2 ${color}`} style={{ left: `${at(Math.min(before, after))}%`, width: `${Math.abs(at(after) - at(before))}%` }} />
          <span className={`absolute top-1/2 size-3 -translate-1/2 rounded-full ${color}`} style={{ left: `${at(after)}%` }} />
        </span>
        <span className="text-right text-sm text-muted tabular-nums md:text-left">
          {before} to {after}
        </span>
        <EloChange change={after - before} className="text-right" />
      </div>
    );
  };

  return (
    <ul>
      {fights.map((fight) => {
        const first = fight.winner ?? "a";
        return (
          <li key={fight.id} className="border-t border-line py-3.5">
            <Link href={`${paths.fight(fight.event.slug, fight.slug)}#elo`} className="group block">
              <span className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm text-muted">
                <span>
                  {fight.weightClass}
                  {fight.isTitle && " title"}: {story.resultLine(fight)}
                </span>
                <span className="font-semibold text-bone group-hover:text-lime">Why it moved</span>
              </span>
              {line(fight, first)}
              {line(fight, scoring.other(first))}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
