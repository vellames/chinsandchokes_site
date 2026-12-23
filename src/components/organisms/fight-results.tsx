import { type Fight, scoring, story } from '@/modules/fights';

/** The official result beside our AI judge's. */
export function FightResults({
  fight,
  officialTotals,
}: {
  fight: Fight;
  officialTotals: string | null;
}) {
  const ai = story.aiLine(fight);
  const names = story.names(fight.fighters);
  const winner = fight.winner ? `${names[fight.winner]} wins` : story.resultLine(fight);
  const closest = Math.min(...fight.rounds.flatMap((r) => (r.ai ? [r.ai.confidence] : [])));
  return (
    <div className="card grid divide-line max-sm:divide-y sm:grid-flow-col sm:auto-cols-fr sm:divide-x">
      <div className="p-5">
        <p className="text-sm text-muted">Official result</p>
        <p className="figure mt-1">{winner}</p>
        {fight.winner && (
          <p className="mt-1.5 text-muted">
            {story.howItEnded(fight)}
            {officialTotals && `: ${officialTotals}`}
          </p>
        )}
      </div>
      {ai && (
        <div className="p-5">
          <p className="text-sm text-muted">
            Our AI judge{scoring.wentToCards(fight.method) ? '' : ' when it ended'}
          </p>
          <p className="figure mt-1">{ai}</p>
          <p className="mt-1.5 text-muted">
            Closest round: {closest < 0.6 && 'only '}
            {Math.round(closest * 100)}% sure
          </p>
        </div>
      )}
    </div>
  );
}
