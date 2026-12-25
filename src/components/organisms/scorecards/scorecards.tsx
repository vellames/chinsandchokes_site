import { Link } from '@/components/atoms/link/link';
import { paths } from '@/lib/site';
import { type Corner, type Fight, type ScorePair, scoring, story } from '@/modules/fights';
import { useT } from '@/i18n/server';

/** The round or fight winner's points first: "10–9", and "8–9" when deductions cost them the lead. */
function points(score: ScorePair, winner: Corner | null): string {
  const first = winner ?? 'a';
  return `${score[first]}–${score[scoring.other(first)]}`;
}

const TINT: Record<Corner | 'even', string> = {
  a: 'border-ink bg-ink font-semibold text-page',
  b: 'border-edge font-semibold',
  even: 'border-line text-muted',
};

const USUAL = '10–9';

/** Three letters for small screens; more when both fighters would look the same. */
function abbreviations(names: Readonly<Record<Corner, string>>): Record<Corner, string> {
  const cut = (corner: Corner, length: number) =>
    names[corner].replace(/[^\p{L}]/gu, '').slice(0, length);
  const length = cut('a', 3) === cut('b', 3) ? 5 : 3;
  return { a: cut('a', length), b: cut('b', length) };
}

/** Who won each round for every official judge and for ours. The points only show when a round wasn't the usual 10–9. */
export function Scorecards({ fight }: { fight: Fight }) {
  const { common, scorecards: t } = useT().fightParts;
  const names = story.names(fight.fighters);
  const short = abbreviations(names);
  const judged = Math.max(0, ...fight.scorecards.map((card) => card.rounds.length));
  const scored = fight.rounds.filter((r) => r.ai || r.number <= judged);
  const ours = scored.some((r) => r.ai);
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
      t.even
    );

  const roundCell = (score: ScorePair, round: number, winner: Corner | null) => {
    const text = points(score, winner);
    return (
      <td key={round} className="px-0.5 py-1.5 sm:px-1 sm:py-2">
        <div
          className={` border px-0.5 py-1.5 text-center text-xs sm:text-sm ${TINT[winner ?? 'even']}`}
        >
          <span className="block truncate">{label(winner)}</span>
          <span className={text === USUAL ? 'sr-only' : 'block font-normal'}>{text}</span>
        </div>
      </td>
    );
  };

  const totalCell = (score: ScorePair) => {
    const lead = scoring.leader(score);
    return (
      <td className="py-2 pr-3 text-right text-sm sm:pr-4 sm:text-base">
        <b className="font-bold tabular-nums">{points(score, lead)}</b>{' '}
        <span className="block truncate sm:inline">{label(lead)}</span>
      </td>
    );
  };

  return (
    <div className="card">
      <table className="w-full table-fixed">
        <thead>
          <tr className="text-sm text-muted">
            <th scope="col" className="w-[25%] py-3 pl-3 text-left font-medium sm:w-[20%] sm:pl-4">
              {t.judge}
            </th>
            {scored.map((r) => (
              <th key={r.number} scope="col" className="py-3 font-medium">
                <span className="hidden sm:inline">{common.round(r.number)}</span>
                <span className="sm:hidden">{common.roundShort(r.number)}</span>
              </th>
            ))}
            <th scope="col" className="w-[21%] py-3 pr-3 text-right font-medium sm:pr-4">
              {t.total}
            </th>
          </tr>
        </thead>
        <tbody>
          {fight.scorecards.map((card) => (
            <tr key={card.judge} className="border-t border-line">
              <th
                scope="row"
                className="py-2 pr-1 pl-3 text-left text-sm font-normal sm:pl-4 sm:text-base"
              >
                {card.slug ? (
                  <Link href={paths.officialJudge(card.slug)} className="hover:underline">
                    {card.judge}
                  </Link>
                ) : (
                  card.judge
                )}
              </th>
              {scored.map((r) => {
                const score = card.rounds[r.number - 1];
                return score ? (
                  roundCell(score, r.number, scoring.roundWinner(score, r.number, fight.deductions))
                ) : (
                  <td key={r.number} />
                );
              })}
              {totalCell(scoring.total(card))}
            </tr>
          ))}
          {ours && (
            <tr className="border-t border-line bg-fill">
              <th
                scope="row"
                className="py-2 pr-1 pl-3 text-left text-sm font-bold sm:pl-4 sm:text-base"
              >
                {common.ourAiJudge}
              </th>
              {scored.map((r) =>
                r.ai ? roundCell(r.ai.score, r.number, r.ai.winner) : <td key={r.number} />,
              )}
              {fight.ai ? totalCell(fight.ai) : <td />}
            </tr>
          )}
          {ours && (
            <tr className="bg-fill text-sm text-muted">
              <th scope="row" className="pr-1 pb-3 pl-3 text-left font-normal sm:pl-4">
                {t.howSure}
              </th>
              {scored.map((r) => (
                <td
                  key={r.number}
                  className={`pb-3 text-center tabular-nums ${r.ai && r.ai.confidence < 0.6 ? 'font-bold text-ink' : ''}`}
                >
                  {r.ai && common.percent(Math.round(r.ai.confidence * 100))}
                </td>
              ))}
              <td />
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
