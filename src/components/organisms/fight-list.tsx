import Link from "next/link";
import { type Corner, type FightSummary, rating, scoring, story } from "@/modules/fights";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";
import { EloChange } from "../atoms/elo-change";
import { FighterThumb } from "../atoms/fighter-thumb";
import { ResultBadge } from "../atoms/result-badge";

/** Fights as rows: the winner on top with a filled badge, how it ended, and our AI judge's card. */
export function FightList({ fights, showEvent = false }: { fights: readonly FightSummary[]; showEvent?: boolean }) {
  return (
    <ul className="border-t border-line">
      {fights.map((fight) => {
        const ai = story.aiLine(fight);
        const first = fight.winner ?? "a";
        const how = story.resultLine(fight).split(", ").slice(1).join(", ") || story.resultLine(fight);
        return (
          <li key={fight.id} className="border-b border-line">
            <Link href={paths.fight(fight.event.slug, fight.slug)} className="group grid gap-x-8 gap-y-3 py-5 md:grid-cols-[2fr_1fr] md:items-center">
              <span className="block min-w-0 space-y-2">
                <Side fight={fight} corner={first} />
                <Side fight={fight} corner={scoring.other(first)} />
              </span>
              <span className="text-[0.95rem]">
                <span className="block font-semibold">{capitalize(how)}</span>
                <span className="mt-0.5 block text-sm text-muted">
                  {fight.weightClass}
                  {fight.isTitle && " title"}
                  {showEvent && `, ${fight.event.name}, ${formatDay(fight.event.date)}`}
                </span>
                <span className="mt-1.5 block text-sm text-muted">
                  {ai ? (
                    <>
                      Our AI judge: <b className="text-bone">{ai}</b>
                      {fight.aiDisagrees && <span className="text-lime"> (a different winner)</span>}
                    </>
                  ) : (
                    story.noAiReason(fight)
                  )}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Side({ fight, corner }: { fight: FightSummary; corner: Corner }) {
  const change = fight.elo?.sides[corner];
  const result = fight.winner ? (fight.winner === corner ? "win" : "loss") : fight.method === "draw" ? "draw" : "no_contest";
  return (
    <span className="grid grid-cols-[4rem_auto_1fr_auto] items-center gap-x-3">
      <ResultBadge result={result} className={result === "no_contest" ? "!text-xs" : ""} />
      <FighterThumb shortName={fight.fighters[corner].shortName} />
      <span className={`headline min-w-0 text-[1.6rem] group-hover:text-lime ${result === "loss" ? "text-muted" : "text-bone"}`}>{fight.fighters[corner].name}</span>
      {change && (
        <span className="text-right text-[0.95rem]">
          <EloChange change={rating.difference(change)} /> <span className="text-sm text-muted">Elo</span>
        </span>
      )}
    </span>
  );
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
