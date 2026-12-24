import { type Fight, scoring, story } from '@/modules/fights';
import { useT } from '@/i18n/server';

/** A coin flip is 50% sure, so the bar starts there. */
const reach = (confidence: number) => Math.round(Math.max(0, confidence - 0.5) * 200);

/** The whole fight at a glance: each round leans to the fighter our AI judge gave it to, further the surer it was. */
export function FightStrip({ fight }: { fight: Fight }) {
  const { common, fightStrip: t } = useT().fightParts;
  const names = story.names(fight.fighters);
  const rounds = fight.rounds.flatMap((round) => {
    const winner = round.ai?.winner;
    return round.ai && winner ? [{ number: round.number, winner, ai: round.ai }] : [];
  });
  if (rounds.length < 2) return null;
  return (
    <div className="card p-4 sm:p-5">
      <div aria-hidden="true" className="mb-3 flex justify-between pl-10 font-semibold sm:pr-56">
        <span>{names.a}</span>
        <span>{names.b}</span>
      </div>
      <ol className="grid gap-2.5">
        {rounds.map(({ number, winner, ai }) => {
          const votes = scoring.roundVotes(fight, number);
          const other = scoring.other(winner);
          const judges = votes[other] > votes[winner] + votes.even;
          return (
            <li key={number} className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="w-7 font-semibold">
                <span aria-hidden="true">{common.roundShort(number)}</span>
                <span className="sr-only">{common.round(number)}</span>
              </span>
              <span
                aria-hidden="true"
                className="flex h-6 min-w-40 grow basis-40 overflow-hidden bg-fill"
              >
                <span className="flex grow basis-0 justify-end">
                  {winner === 'a' && (
                    <span
                      data-side="a"
                      className="bg-lime"
                      style={{ width: `${reach(ai.confidence)}%` }}
                    />
                  )}
                </span>
                <span className="w-0.5 bg-page" />
                <span className="flex grow basis-0">
                  {winner === 'b' && (
                    <span
                      data-side="b"
                      className="bg-ink"
                      style={{ width: `${reach(ai.confidence)}%` }}
                    />
                  )}
                </span>
              </span>
              <span className="basis-full pl-10 text-sm text-muted sm:basis-52 sm:pl-0">
                {t.lean(
                  names[winner],
                  Math.round(ai.confidence * 100),
                  judges ? names[other] : null,
                )}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
