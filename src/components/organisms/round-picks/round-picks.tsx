import type { ReactNode } from 'react';
import { type Corner, type Fight, type ScorePair, scoring, story } from '@/modules/fights';
import { useT } from '@/i18n/server';
import { initials } from '@/lib/initials';

/** Two letters per fighter, or three of the short name when both would look the same. */
function marks({ a, b }: Fight['fighters']): Record<Corner, string> {
  if (initials(a) !== initials(b)) return { a: initials(a), b: initials(b) };
  const cut = (name: string) =>
    name
      .replace(/[^\p{L}]/gu, '')
      .slice(0, 3)
      .toUpperCase();
  return { a: cut(a.shortName), b: cut(b.shortName) };
}

const FILL: Record<Corner | 'even', string> = {
  a: 'bg-lime text-charcoal',
  b: 'bg-tile text-bone',
  even: 'border border-line text-muted',
};

/** Who each judge gave each round to, at a glance: one color per fighter. The points are on the page of the fight. */
export function RoundPicks({ fight, label }: { fight: Fight; label: string }) {
  const { common, scorecards: t } = useT().fightParts;
  const names = story.names(fight.fighters);
  const short = marks(fight.fighters);
  const count = fight.rounds.length;
  const columns = { gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` };
  const middle = Math.ceil(count / 2);

  const row = (
    judge: string,
    picks: readonly (Corner | null | undefined)[],
    score: ScorePair | null,
    className: string,
  ): ReactNode => {
    const lead = score && scoring.leader(score);
    const first = lead ?? 'a';
    return (
      <div key={judge} role="row" style={columns} className={`grid gap-x-1 gap-y-2 ${className}`}>
        <div
          role="rowheader"
          style={{ gridColumn: `1 / span ${middle}` }}
          className="truncate font-semibold"
        >
          {judge}
        </div>
        {picks.map((pick, i) => (
          <div
            key={i}
            role="cell"
            className={`row-start-2 grid h-11 place-items-center font-bold ${pick === undefined ? '' : FILL[pick ?? 'even']}`}
          >
            {pick !== undefined && (
              <>
                <span aria-hidden="true">{pick ? short[pick] : '–'}</span>
                <span className="sr-only">{pick ? names[pick] : t.even}</span>
              </>
            )}
          </div>
        ))}
        <div
          role="cell"
          style={{ gridColumn: `${middle + 1} / -1` }}
          className="row-start-1 text-right whitespace-nowrap"
        >
          {score && `${score[first]}–${score[scoring.other(first)]} ${lead ? names[lead] : t.even}`}
        </div>
      </div>
    );
  };

  return (
    <div role="table" aria-label={label}>
      <div role="row" style={columns} className="kicker relative grid gap-x-1 text-muted">
        <span role="columnheader" className="sr-only">
          {t.judge}
        </span>
        {fight.rounds.map(({ number }) => (
          <span key={number} role="columnheader" className="text-center">
            {common.roundShort(number)}
          </span>
        ))}
        <span role="columnheader" className="sr-only">
          {t.total}
        </span>
      </div>
      {fight.scorecards.map((card) =>
        row(
          card.judge,
          fight.rounds.map(({ number }) => {
            const score = card.rounds[number - 1];
            return score && scoring.roundWinner(score, number, fight.deductions);
          }),
          scoring.total(card),
          'mt-4',
        ),
      )}
      {fight.rounds.some((r) => r.ai) &&
        row(
          common.ourAiJudge,
          fight.rounds.map((r) => r.ai?.winner),
          fight.ai,
          'mt-5 border-t border-line pt-5',
        )}
    </div>
  );
}
