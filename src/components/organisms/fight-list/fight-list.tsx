import { Link } from '@/components/atoms/link/link';
import {
  type Corner,
  divisionName,
  type FightSummary,
  rating,
  scoring,
  story,
} from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { rich } from '@/i18n/rich';
import { useLocale, useT } from '@/i18n/server';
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
  const { common, fightList: t } = useT().fightParts;
  const locale = useLocale();
  return (
    <ul className="grid gap-4 lg:grid-cols-2">
      {fights.map((fight) => {
        const ai = story.aiLine(fight, locale);
        const first = fight.winner ?? 'a';
        return (
          <li key={fight.id}>
            <Link
              href={`${paths.fight(fight.event.slug, fight.slug)}${showJudge ? '' : '#elo'}`}
              className="card flex h-full flex-col hover:border-edge"
            >
              <span className="px-4 py-3 text-sm text-muted">
                <span className="flex justify-between gap-4">
                  <span>
                    {t.heading(
                      divisionName(fight.weightClass, locale),
                      fight.isTitle,
                      story.howItEnded(fight, locale),
                    )}
                  </span>
                  {fight.elo && <span className="shrink-0">{common.ourElo}</span>}
                </span>
                {showEvent && t.eventOn(fight.event.name, formatDay(fight.event.date, locale))}
              </span>
              <Side fight={fight} corner={first} />
              <Side fight={fight} corner={scoring.other(first)} />
              {showJudge && (
                <span className="mt-auto border-t border-line px-4 py-3 text-sm text-muted">
                  {ai ? (
                    <>
                      {rich(t.aiCard(ai), {
                        b: (card) => <b className="font-semibold text-ink">{card}</b>,
                      })}
                      {fight.aiDisagrees && (
                        <span className="ml-2 bg-lime px-2 py-0.5 font-semibold text-charcoal">
                          {t.differentWinner}
                        </span>
                      )}
                    </>
                  ) : (
                    story.noAiReason(fight, locale)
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
