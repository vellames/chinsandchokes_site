import Link from 'next/link';
import { type Corner, type FightSummary, rating, scoring, story } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { EloChange } from '@/components/atoms/elo-change/elo-change';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ResultBadge } from '@/components/atoms/result-badge/result-badge';

/**
 * One box per fight: how it ended, the winner over the loser, and what our Elo did to each. `showJudge` adds our
 * AI judge's card, `showEvent` the night, for lists that mix cards.
 */
export function FightList({
  fights,
  showEvent = false,
  showJudge = true,
}: {
  fights: readonly FightSummary[];
  showEvent?: boolean;
  showJudge?: boolean;
}) {
  return (
    <ul className="grid gap-4 lg:grid-cols-2">
      {fights.map((fight) => {
        const ai = story.aiLine(fight);
        const first = fight.winner ?? 'a';
        const how =
          story.resultLine(fight).split(', ').slice(1).join(', ') || story.resultLine(fight);
        return (
          <li key={fight.id}>
            <Link
              href={`${paths.fight(fight.event.slug, fight.slug)}${showJudge ? '' : '#elo'}`}
              className="card flex h-full flex-col hover:border-edge"
            >
              <span className="px-4 py-3 text-sm text-muted">
                <span className="flex justify-between gap-4">
                  <span>
                    {fight.weightClass}
                    {fight.isTitle && ' title'}. {capitalize(how)}
                  </span>
                  {fight.elo && <span className="shrink-0">Our Elo</span>}
                </span>
                {showEvent && `${fight.event.name}, ${formatDay(fight.event.date)}`}
              </span>
              <Side fight={fight} corner={first} />
              <Side fight={fight} corner={scoring.other(first)} />
              {showJudge && (
                <span className="mt-auto border-t border-line px-4 py-3 text-sm text-muted">
                  {ai ? (
                    <>
                      Our AI judge: <b className="font-semibold text-ink">{ai}</b>
                      {fight.aiDisagrees && (
                        <span className="ml-2 rounded-md bg-lime px-2 py-0.5 font-semibold text-charcoal">
                          Different winner
                        </span>
                      )}
                    </>
                  ) : (
                    story.noAiReason(fight)
                  )}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Side({ fight, corner }: { fight: FightSummary; corner: Corner }) {
  const side = fight.elo?.sides[corner];
  const result = fight.winner
    ? fight.winner === corner
      ? 'win'
      : 'loss'
    : fight.method === 'draw'
      ? 'draw'
      : 'no_contest';
  return (
    <span className="flex min-h-15 items-center gap-3 border-t border-line px-4 py-2">
      <ResultBadge result={result} />
      <FighterThumb fighter={fight.fighters[corner]} />
      <span className={`min-w-0 grow ${result === 'loss' ? 'text-muted' : 'font-semibold'}`}>
        {fight.fighters[corner].name}
      </span>
      {side && (
        <>
          <EloChange change={rating.difference(side)} />
          <span className="w-11 text-right tabular-nums">{side.after}</span>
        </>
      )}
    </span>
  );
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
