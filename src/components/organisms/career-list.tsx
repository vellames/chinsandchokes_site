import Link from "next/link";
import { type BoutMethod, career, type CareerEntry, eloReason, rating, scoring, story } from "@/modules/fights";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";
import { EloChange } from "../atoms/elo-change";
import { FighterThumb } from "../atoms/fighter-thumb";
import { ResultBadge } from "../atoms/result-badge";
import { EloReasonText } from "../molecules/elo-reason";

const METHOD: Record<BoutMethod, string> = {
  decision: "Decision",
  ko_tko: "KO/TKO",
  submission: "Submission",
  dq: "Disqualification",
};

/** Points that fill one side of the bar. A bigger change just fills it. */
const FULL_BAR = 200;

/** Every professional fight of a career. The ones we rate show the points and open to say why. */
export function CareerList({ entries }: { entries: readonly CareerEntry[] }) {
  return (
    <ul className="border-t border-line">
      {entries.map((item) => {
        const row = item.kind === "fight" ? fromFight(item.entry) : fromBout(item.entry);
        const change = row.elo && rating.difference(row.elo);
        return (
          <li key={row.key} className={`border-b border-l-4 border-b-line py-4 pl-4 ${row.result === "win" ? "border-l-lime" : row.result === "loss" ? "border-l-muted/50" : "border-l-transparent"}`}>
            <div className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-x-4 gap-y-2 lg:grid-cols-[4.5rem_1.5fr_1fr_1.3fr]">
              <ResultBadge result={row.result} className={`self-start lg:self-center ${row.result === "no_contest" ? "!text-xs" : ""}`} />
              <div className="flex min-w-0 items-center gap-3">
                <FighterThumb shortName={row.opponent.shortName} />
                <div className="min-w-0">
                  <p className="headline text-[1.6rem] text-bone">
                    {row.opponent.slug ? (
                      <Link href={paths.fighter(row.opponent.slug)} className="hover:text-lime">
                        {row.opponent.name}
                      </Link>
                    ) : (
                      row.opponent.name
                    )}
                  </p>
                  <p className="mt-1 text-[0.95rem] lg:hidden">{row.how}</p>
                  <p className="mt-0.5 text-sm text-muted">{[row.event, formatDay(item.date)].filter(Boolean).join(", ")}</p>
                </div>
              </div>
              <p className="hidden text-[0.95rem] lg:block">{row.how}</p>
              {row.elo && change !== null && (
                <div className="self-start text-right lg:grid lg:grid-cols-[3.75rem_1fr] lg:items-center lg:gap-x-4 lg:self-center lg:text-left">
                  <p className="lg:text-right">
                    <EloChange change={change} className="text-2xl lg:text-xl" />
                  </p>
                  <div className="lg:flex lg:items-center lg:gap-4">
                    <Bar change={change} />
                    <p className="text-sm whitespace-nowrap text-muted tabular-nums">
                      {row.elo.before} to {row.elo.after}
                    </p>
                  </div>
                </div>
              )}
            </div>
            {(row.reason || row.link) && (
              <div className="mt-2 flex flex-wrap items-start gap-x-7 lg:pl-[5.5rem]">
                {row.reason && change !== null && (
                  <details className="group min-w-0 open:basis-full">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-[0.95rem] font-semibold text-lime underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                      <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3 fill-none stroke-current stroke-2 transition-transform group-open:rotate-90">
                        <path d="m4 1.5 4.5 4.5L4 10.5" />
                      </svg>
                      Why {rating.signed(change)}
                      <span className="sr-only"> against {row.opponent.name}</span>
                    </summary>
                    <div className="mb-3 bg-graphite-2 p-4 sm:p-5">
                      <EloReasonText reason={row.reason} name={row.me} />
                    </div>
                  </details>
                )}
                {row.link && (
                  <Link
                    href={row.link}
                    aria-label={`${row.linkText}: ${row.opponent.name}, ${formatDay(item.date)}`}
                    className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-bone underline decoration-muted/50 underline-offset-4 hover:text-lime"
                  >
                    {row.linkText}
                  </Link>
                )}
                {row.ai && (
                  <p className="flex min-h-11 items-center text-sm text-muted">
                    <span>
                      Our AI judge: <b className="text-bone">{row.ai}</b>
                      {row.disagrees && <span className="text-lime"> (a different winner)</span>}
                    </span>
                  </p>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Right of the middle line for points won, left of it for points lost. */
function Bar({ change }: { change: number }) {
  const width = `${Math.min(50, (50 * Math.abs(change)) / FULL_BAR)}%`;
  return (
    <span aria-hidden="true" className="relative hidden h-3 min-w-24 grow lg:block">
      <span className="absolute -inset-y-1.5 left-1/2 border-l border-muted/60" />
      <span className={`absolute inset-y-0 ${change > 0 ? "left-1/2 bg-lime" : "right-1/2 bg-bone"}`} style={{ width }} />
    </span>
  );
}

type Analysed = Extract<CareerEntry, { kind: "fight" }>["entry"];
type Bout = Extract<CareerEntry, { kind: "bout" }>["entry"];

function how(method: string | null, round: number | null, second: number | null, showTime: boolean): string {
  const when = showTime && round ? `${method ? "round" : "Round"} ${round}${second !== null ? `, ${story.clock(second)}` : ""}` : null;
  return [method, when].filter(Boolean).join(", ");
}

function fromFight(entry: Analysed) {
  const { fight, corner } = entry;
  const method = career.methodOf(fight.method);
  const name = scoring.isDecision(fight.method) ? capitalize(story.decisionName(fight.method)) : method && METHOD[method];
  return {
    key: fight.id,
    result: career.resultOf(entry),
    me: story.names(fight.fighters)[corner],
    opponent: fight.fighters[scoring.other(corner)],
    event: `${fight.event.name}${fight.isTitle ? " (title fight)" : ""}`,
    how: how(name, fight.endRound, fight.endSecond, !scoring.wentToCards(fight.method)),
    ai: story.aiLine(fight),
    elo: entry.elo,
    reason: eloReason(fight, corner),
    disagrees: fight.aiDisagrees,
    linkText: entry.rounds.length > 0 ? "Round by round" : "See the fight",
    link: paths.fight(fight.event.slug, fight.slug),
  };
}

function fromBout(bout: Bout) {
  return {
    key: `${bout.date}-${bout.opponent.name}`,
    result: bout.result,
    me: "",
    opponent: bout.opponent,
    event: bout.eventName,
    how: how(bout.method && METHOD[bout.method], bout.endRound, bout.endSecond, bout.method !== null && bout.method !== "decision"),
    ai: null,
    elo: null,
    reason: null,
    disagrees: false,
    linkText: null,
    link: null,
  };
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
