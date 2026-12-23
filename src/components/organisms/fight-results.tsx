import { type Fight, scoring, story } from "@/modules/fights";

/** The official result beside our AI judge's. */
export function FightResults({ fight, officialTotals }: { fight: Fight; officialTotals: string | null }) {
  const ai = story.aiLine(fight);
  const names = story.names(fight.fighters);
  const winner = fight.winner ? `${names[fight.winner]} wins` : story.resultLine(fight);
  const closest = Math.min(...fight.rounds.flatMap((r) => (r.ai ? [r.ai.confidence] : [])));
  return (
    <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      <div className="border-t border-line pt-4">
        <p className="text-[0.95rem] text-muted">Official result</p>
        <p className="headline mt-1.5 text-4xl sm:text-5xl">{winner}</p>
        {fight.winner && (
          <p className="mt-2">
            {story.howItEnded(fight)}
            {officialTotals && `: ${officialTotals}`}
          </p>
        )}
      </div>
      {ai && (
        <div className="border-t border-lime pt-4">
          <p className="text-[0.95rem] text-lime">Our AI judge{scoring.wentToCards(fight.method) ? "" : " when it ended"}</p>
          <p className="headline mt-1.5 text-4xl sm:text-5xl">{ai}</p>
          <p className="mt-2">Closest round: {closest < 0.6 && "only "}{Math.round(closest * 100)}% sure</p>
        </div>
      )}
    </div>
  );
}
