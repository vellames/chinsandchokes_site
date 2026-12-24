import Link from 'next/link';
import {
  type AnalysedFight,
  career,
  type FighterProfile,
  headlines,
  rating as elo,
  scoring,
  story,
  type TitleStretch,
} from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { EloChart } from '@/components/organisms/elo-chart/elo-chart';

const RESULT = { win: 'Win', loss: 'Loss', draw: 'Draw', no_contest: 'No contest' } as const;

/** What the panel of the chart says about a night, and where its rounds are. */
function fightOf(entry: AnalysedFight | undefined) {
  if (!entry) return {};
  const { fight, corner } = entry;
  const rival = scoring.other(corner);
  return {
    how: story.howItEnded(fight),
    href: paths.fight(fight.event.slug, fight.slug),
    title: fight.isTitle && career.resultOf(entry) === 'win',
    opponentElo: fight.elo?.sides[rival]?.before,
    face: fight.fighters[rival],
  };
}

/** "Lightweight title, Jun 1, 2024 to Jun 28, 2025", or "..., since May 9, 2026" while nobody else won one. */
const stretchLabel = ({ division, from, to }: TitleStretch) =>
  `${division} title, ${to ? `${formatDay(from)} to ${formatDay(to)}` : `since ${formatDay(from)}`}`;

/**
 * The Elo of a whole career in one chart, then the best wins. Nothing to draw before the second rated night.
 * `stretches` shade the days when the fighter was the last to win a title fight of a division.
 */
export function FighterCareer({
  fighter,
  stretches = [],
}: {
  fighter: FighterProfile;
  stretches?: readonly TitleStretch[];
}) {
  const points = career.eloPoints(fighter.fights);
  // The same fights as the points, in the same order: oldest first.
  const rated = fighter.fights.filter((entry) => entry.elo).reverse();
  const summary = fighter.rating && career.eloSummary(fighter.rating, points);
  if (!summary || points.length < 2) return null;
  const best = points.reduce((x, y) => (y.change > x.change ? y : x));
  const wins = career.bestWins(fighter.fights);
  const worst = points.reduce((x, y) => (y.change < x.change ? y : x));
  const divisions = [...new Set(stretches.map((stretch) => stretch.division))];
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section id="elo" className="scroll-mt-28 pt-14">
        <h2 className="title">
          {headlines.careerHeadline(summary, fighter.rating?.active ?? false, formatDay)}
        </h2>
        <p className="mt-2 mb-6 text-muted">
          Our Elo right after each fight. Pick a point to see the night.
        </p>
        <EloChart
          name={fighter.name}
          stretches={stretches.map((stretch) => ({
            ...stretch,
            label: stretchLabel(stretch),
            tone: divisions.indexOf(stretch.division),
          }))}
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
        >
          <dl className="mt-5 grid grid-cols-2 gap-x-6">
            {best.change > 0 && <Extreme label="Most points won" point={best} />}
            {worst.change < 0 && <Extreme label="Most points lost" point={worst} />}
          </dl>
        </EloChart>
        {stretches.length > 0 && (
          <p className="mt-3 max-w-3xl text-sm text-muted">
            Shaded: from a title-fight win until someone else won one in that division. Belts given
            up or taken away aren&apos;t in our data.
          </p>
        )}
      </section>
      {wins.length > 0 && (
        <section className="pt-16">
          <h2 className="title">Best wins</h2>
          <p className="mt-2 mb-4 text-muted">
            The strongest fighters {fighter.name} beat, by the Elo they had that night.
          </p>
          <ol className="card grid gap-x-10 md:grid-cols-3">
            {wins.map(({ fight, opponent, opponentElo }) => (
              <li key={fight.id} className="border-b border-line md:border-b-0">
                <Link
                  href={paths.fight(fight.event.slug, fight.slug)}
                  className="group flex h-full items-center gap-3.5 py-3.5"
                >
                  <FighterThumb fighter={opponent} className="h-[4.25rem] w-14" />
                  <span className="min-w-0 grow">
                    <span className="block font-bold group-hover:underline">{opponent.name}</span>
                    <span className="block text-sm text-muted">
                      {story.howItEnded(fight)}, {formatDay(fight.event.date)}
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="num block text-[2.125rem]">{opponentElo}</span>
                    <span className="kicker text-sm text-muted">Elo that night</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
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
    <div className="border-t-[3px] border-ink pt-2.5">
      <dt className="kicker text-sm text-muted">{label}</dt>
      <dd className="mt-1">
        <span className="figure block text-[2.75rem]">{elo.signed(point.change)}</span>
        <span className="block text-sm text-muted">
          vs. {point.opponent}, {formatDay(point.date)}
        </span>
      </dd>
    </div>
  );
}
