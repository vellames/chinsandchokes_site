import Link from "next/link";
import { career, type FighterProfile, headlines, rating as elo, story } from "@/modules/fights";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";
import { EloChange } from "../atoms/elo-change";
import { FighterThumb } from "../atoms/fighter-thumb";
import { EloChart } from "./elo-chart";

const RESULT = { win: "Win", loss: "Loss", draw: "Draw", no_contest: "No contest" } as const;

/** The Elo of a whole career in one chart. Nothing to draw before the second rated night. */
export function FighterCareer({ fighter }: { fighter: FighterProfile }) {
  const points = career.eloPoints(fighter.fights);
  const summary = fighter.rating && career.eloSummary(fighter.rating, points);
  if (!summary || points.length < 2) return null;
  const best = points.reduce((x, y) => (y.change > x.change ? y : x));
  const wins = career.bestWins(fighter.fights);
  const worst = points.reduce((x, y) => (y.change < x.change ? y : x));
  return (
    <section className="border-y border-line bg-graphite-2">
      <div className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14">
        <h2 className="headline mb-7 max-w-[40ch] text-4xl text-balance sm:text-5xl lg:text-6xl">{headlines.careerHeadline(summary, fighter.rating?.active ?? false, formatDay)}</h2>
        <EloChart
          name={fighter.name}
          points={points.map((p) => ({
            date: p.date,
            day: formatDay(p.date),
            elo: p.elo,
            change: elo.signed(p.change),
            result: RESULT[p.result],
            won: p.result === "win",
            opponent: p.opponent,
          }))}
        />
        <dl className="mt-7 grid gap-x-12 gap-y-4 sm:grid-cols-2">
          {best.change > 0 && <Extreme label="Most points won" point={best} />}
          {worst.change < 0 && <Extreme label="Most points lost" point={worst} />}
        </dl>
        {wins.length > 0 && (
          <div className="mt-11">
            <h3 className="headline text-3xl">Best wins</h3>
            <p className="mt-1.5 text-muted">The strongest fighters {fighter.name} beat, by the Elo they had that night.</p>
            <ol className="mt-4 grid gap-x-12 sm:grid-cols-3">
              {wins.map(({ fight, opponent, opponentElo }) => (
                <li key={fight.id} className="border-t border-line">
                  <Link href={paths.fight(fight.event.slug, fight.slug)} className="group flex items-center gap-3.5 py-3.5">
                    <FighterThumb shortName={opponent.shortName} className="w-11" />
                    <span className="min-w-0 grow">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="headline text-2xl group-hover:text-lime">{opponent.name}</span>
                        <span className="headline text-2xl text-lime">{opponentElo}</span>
                      </span>
                      <span className="text-sm text-muted">
                        {story.howItEnded(fight)}, {formatDay(fight.event.date)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}

function Extreme({ label, point }: { label: string; point: ReturnType<typeof career.eloPoints>[number] }) {
  return (
    <div className="border-t border-line pt-3">
      <dt className="text-[0.95rem] text-muted">{label}</dt>
      <dd className="mt-1 flex flex-wrap items-baseline gap-x-3">
        <EloChange change={point.change} className="text-2xl" />
        <span>
          vs. {point.opponent}, {formatDay(point.date)}
        </span>
      </dd>
    </div>
  );
}
