import { type Corner, type Fight, type ScorePair, scoring, story } from "@/modules/fights";

/** The round or fight winner's points first: "10–9", and "8–9" when deductions cost them the lead. */
function points(score: ScorePair, winner: Corner | null): string {
  const first = winner ?? "a";
  return `${score[first]}–${score[scoring.other(first)]}`;
}

const TINT: Record<Corner | "even", string> = {
  a: "bg-bone text-charcoal",
  b: "bg-graphite text-bone",
  even: "border border-line text-muted",
};

/** Three letters for small screens; more when both fighters would look the same. */
function abbreviations(names: Readonly<Record<Corner, string>>): Record<Corner, string> {
  const cut = (corner: Corner, length: number) => names[corner].replace(/[^\p{L}]/gu, "").slice(0, length).toUpperCase();
  const length = cut("a", 3) === cut("b", 3) ? 5 : 3;
  return { a: cut("a", length), b: cut("b", length) };
}

/** Every official card and ours, round by round. The rounds the judges disagreed on get a lime frame. */
export function Scorecards({ fight }: { fight: Fight }) {
  const names = story.names(fight.fighters);
  const short = abbreviations(names);
  const judged = Math.max(0, ...fight.scorecards.map((card) => card.rounds.length));
  const scored = fight.rounds.filter((r) => r.ai || r.number <= judged);
  const ours = scored.some((r) => r.ai);
  const disputed = new Set(scoring.disputedRounds(fight));
  if (scored.length === 0) return null;

  const label = (corner: Corner | null) =>
    corner ? (
      <>
        <span className="hidden sm:inline">{names[corner]}</span>
        <abbr title={names[corner]} className="no-underline sm:hidden">
          {short[corner]}
        </abbr>
      </>
    ) : (
      "Even"
    );

  const roundCell = (score: ScorePair, round: number, winner: Corner | null) => (
    <td key={round} className="p-0.5 sm:p-1">
      <div className={`px-0.5 py-2 text-center sm:py-3 ${TINT[winner ?? "even"]} ${disputed.has(round) ? "outline-2 -outline-offset-2 outline-lime" : ""}`}>
        <span className="headline block text-lg sm:text-2xl">
          {points(score, winner)}
        </span>
        <span className="block text-[0.7rem] sm:text-[0.8rem]">{label(winner)}</span>
      </div>
    </td>
  );

  const totalCell = (score: ScorePair) => {
    const lead = scoring.leader(score);
    return (
      <td className="p-0.5 text-center sm:p-1">
        <span className="headline block text-xl sm:text-3xl">
          {points(score, lead)}
        </span>
        <span className="block text-[0.7rem] text-muted sm:text-[0.8rem]">{label(lead)}</span>
      </td>
    );
  };

  return (
    <table className="w-full table-fixed">
      <thead>
        <tr className="text-xs text-muted sm:text-sm">
          <th scope="col" className="w-[22%] py-2 text-left font-semibold">
            Judge
          </th>
          {scored.map((r) => (
            <th key={r.number} scope="col" className="py-2 font-semibold">
              <span className="hidden sm:inline">Round {r.number}</span>
              <span className="sm:hidden">R{r.number}</span>
            </th>
          ))}
          <th scope="col" className="w-[16%] py-2 font-semibold">
            Total
          </th>
        </tr>
      </thead>
      <tbody>
        {fight.scorecards.map((card) => (
          <tr key={card.judge}>
            <th scope="row" className="pr-2 text-left text-[0.8rem] font-medium leading-snug sm:text-[0.95rem]">
              {card.judge}
            </th>
            {scored.map((r) => {
              const score = card.rounds[r.number - 1];
              return score ? roundCell(score, r.number, scoring.roundWinner(score, r.number, fight.deductions)) : <td key={r.number} />;
            })}
            {totalCell(scoring.total(card))}
          </tr>
        ))}
        {ours && (
        <tr className="[&>*]:border-t [&>*]:border-lime [&>*]:pt-3">
          <th scope="row" className="pr-2 text-left text-[0.8rem] font-bold leading-snug text-lime sm:text-[0.95rem]">
            Our AI judge
          </th>
          {scored.map((r) => r.ai && roundCell(r.ai.score, r.number, r.ai.winner))}
          {fight.ai && totalCell(fight.ai)}
        </tr>
        )}
        {ours && (
        <tr className="text-xs text-muted sm:text-sm">
          <th scope="row" className="py-2 text-left font-medium">
            How sure it is
          </th>
          {scored.map(
            (r) =>
              r.ai && (
                <td key={r.number} className={`py-2 text-center ${r.ai.confidence < 0.6 ? "text-lime" : ""}`}>
                  {Math.round(r.ai.confidence * 100)}%
                </td>
              ),
          )}
          <td />
        </tr>
        )}
      </tbody>
    </table>
  );
}
