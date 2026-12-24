import { type Fight, scoring, story } from '@/modules/fights';
import { useLocale, useT } from '@/i18n/server';

/** The official result beside our AI judge's. */
export function FightResults({
  fight,
  officialTotals,
}: {
  fight: Fight;
  officialTotals: string | null;
}) {
  const { common, fightResults: t } = useT().fightParts;
  const locale = useLocale();
  const ai = story.aiLine(fight, locale);
  const names = story.names(fight.fighters);
  const winner = fight.winner ? t.wins(names[fight.winner]) : story.resultLine(fight, locale);
  const closest = Math.min(...fight.rounds.flatMap((r) => (r.ai ? [r.ai.confidence] : [])));
  return (
    <div className="card grid divide-line max-sm:divide-y sm:grid-flow-col sm:auto-cols-fr sm:divide-x">
      <div className="p-5">
        <p className="text-sm text-muted">{t.official}</p>
        <p className="figure mt-1">{winner}</p>
        {fight.winner && (
          <p className="mt-1.5 text-muted">
            {t.ended(story.howItEnded(fight, locale), officialTotals)}
          </p>
        )}
      </div>
      {ai && (
        <div className="p-5">
          <p className="text-sm text-muted">
            {scoring.wentToCards(fight.method) ? common.ourAiJudge : t.aiWhenItEnded}
          </p>
          <p className="figure mt-1">{ai}</p>
          <p className="mt-1.5 text-muted">{t.closest(Math.round(closest * 100), closest < 0.6)}</p>
        </div>
      )}
    </div>
  );
}
