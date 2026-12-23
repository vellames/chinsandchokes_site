import Link from 'next/link';
import {
  type AnalysedFight,
  career,
  type FighterProfile,
  headlines,
  rating as elo,
  story,
} from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { EloChange } from '@/components/atoms/elo-change/elo-change';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { EloChart } from '@/components/organisms/elo-chart/elo-chart';

const RESULT = { win: 'Win', loss: 'Loss', draw: 'Draw', no_contest: 'No contest' } as const;

/** What the panel of the chart says about a night, and where its rounds are. */
const fightOf = (entry: AnalysedFight | undefined) =>
  entry && {
    how: story.howItEnded(entry.fight),
    href: paths.fight(entry.fight.event.slug, entry.fight.slug),
  };

/** The Elo of a whole career in one chart. Nothing to draw before the second rated night. */
export function FighterCareer({ fighter }: { fighter: FighterProfile }) {
  const points = career.eloPoints(fighter.fights);
  // The same fights as the points, in the same order: oldest first.
  const rated = fighter.fights.filter((entry) => entry.elo).reverse();
  const summary = fighter.rating && career.eloSummary(fighter.rating, points);
  if (!summary || points.length < 2) return null;
  const best = points.reduce((x, y) => (y.change > x.change ? y : x));
  const wins = career.bestWins(fighter.fights);
  const worst = points.reduce((x, y) => (y.change < x.change ? y : x));
  return (
    <section id="elo" className="scroll-mt-28">
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <h2 className="title">
          {headlines.careerHeadline(summary, fighter.rating?.active ?? false, formatDay)}
        </h2>
        <p className="mt-1 mb-5 text-muted">
          Our Elo right after each fight. Pick a point to see the night.
        </p>
        <div className="card overflow-visible p-4 sm:p-6">
          <EloChart
            name={fighter.name}
            points={points.map((p, i) => ({
              date: p.date,
              day: formatDay(p.date),
              elo: p.elo,
              change: elo.signed(p.change),
              result: RESULT[p.result],
              won: p.result === 'win',
              opponent: p.opponent,
              ...fightOf(rated[i]),
            }))}
          />
        </div>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          {best.change > 0 && <Extreme label="Most points won" point={best} />}
          {worst.change < 0 && <Extreme label="Most points lost" point={worst} />}
        </dl>
        {wins.length > 0 && (
          <div className="mt-11">
            <h3 className="subtitle">Best wins</h3>
            <p className="mt-1.5 text-muted">
              The strongest fighters {fighter.name} beat, by the Elo they had that night.
            </p>
            <ol className="mt-4 grid gap-4 md:grid-cols-3">
              {wins.map(({ fight, opponent, opponentElo }) => (
                <li key={fight.id}>
                  <Link
                    href={paths.fight(fight.event.slug, fight.slug)}
                    className="card group flex h-full items-center gap-3 p-4 hover:border-edge"
                  >
                    <FighterThumb fighter={opponent} />
                    <span className="min-w-0 grow">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="font-semibold group-hover:underline">{opponent.name}</span>
                        <span className="text-lg font-bold tabular-nums">{opponentElo}</span>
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

function Extreme({
  label,
  point,
}: {
  label: string;
  point: ReturnType<typeof career.eloPoints>[number];
}) {
  return (
    <div className="card p-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 flex flex-wrap items-baseline gap-x-3">
        <EloChange change={point.change} className="text-2xl" />
        <span>
          vs. {point.opponent}, {formatDay(point.date)}
        </span>
      </dd>
    </div>
  );
}
