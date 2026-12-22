import Link from "next/link";
import { type BoutMethod, type BoutResult, career, type CareerEntry, scoring, story } from "@/modules/fights";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";

const RESULT: Record<BoutResult, { label: string; tint: string }> = {
  win: { label: "Win", tint: "bg-bone text-charcoal" },
  loss: { label: "Loss", tint: "border border-muted/50 text-bone" },
  draw: { label: "Draw", tint: "border border-line text-muted" },
  no_contest: { label: "No contest", tint: "border border-line text-muted" },
};

const METHOD: Record<BoutMethod, string> = {
  decision: "Decision",
  ko_tko: "KO/TKO",
  submission: "Submission",
  dq: "Disqualification",
};

/** Every professional fight of a career. The ones we analyse link to their page and show our AI judge's card. */
export function CareerList({ entries }: { entries: readonly CareerEntry[] }) {
  return (
    <ul className="border-t border-line">
      {entries.map((item) => {
        const row = item.kind === "fight" ? fromFight(item.entry) : fromBout(item.entry);
        return (
          <li key={row.key} className="grid gap-x-6 gap-y-1.5 border-b border-line py-4 sm:grid-cols-[6.5rem_1fr] lg:grid-cols-[6.5rem_1.7fr_1.1fr_1fr] lg:items-center">
            <span className={`justify-self-start px-2.5 py-1 text-sm font-bold sm:w-full sm:text-center ${RESULT[row.result].tint}`}>
              {RESULT[row.result].label}
            </span>
            <span className="min-w-0">
              <span className="headline block text-[1.6rem] text-bone">
                {row.opponent.slug ? (
                  <Link href={paths.fighter(row.opponent.slug)} className="hover:text-lime">
                    {row.opponent.name}
                  </Link>
                ) : (
                  row.opponent.name
                )}
              </span>
              <span className="mt-0.5 block text-sm text-muted">
                {[row.event, formatDay(item.date)].filter(Boolean).join(", ")}
              </span>
            </span>
            <span className="text-[0.95rem] sm:col-start-2 lg:col-start-auto">{row.how}</span>
            <span className="text-[0.95rem] text-muted sm:col-start-2 lg:col-start-auto">
              {row.link && (
                <>
                  {row.ai && (
                    <span className="block">
                      Our AI judge: <b className={row.disagrees ? "text-lime" : "text-bone"}>{row.ai}</b>
                    </span>
                  )}
                  <Link
                    href={row.link}
                    aria-label={`${row.linkText}: ${row.opponent.name}, ${formatDay(item.date)}`}
                    className="inline-block py-1.5 font-semibold text-lime underline-offset-4 hover:underline"
                  >
                    {row.linkText}
                  </Link>
                </>
              )}
            </span>
          </li>
        );
      })}
    </ul>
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
    opponent: fight.fighters[scoring.other(corner)],
    event: `${fight.event.name}${fight.isTitle ? " (title fight)" : ""}`,
    how: how(name, fight.endRound, fight.endSecond, !scoring.wentToCards(fight.method)),
    ai: story.aiLine(fight),
    disagrees: fight.aiDisagrees,
    linkText: entry.rounds.length > 0 ? "Round by round" : "See the fight",
    link: paths.fight(fight.event.slug, fight.slug),
  };
}

function fromBout(bout: Bout) {
  return {
    key: `${bout.date}-${bout.opponent.name}`,
    result: bout.result,
    opponent: bout.opponent,
    event: bout.eventName,
    how: how(bout.method && METHOD[bout.method], bout.endRound, bout.endSecond, bout.method !== null && bout.method !== "decision"),
    ai: null,
    disagrees: false,
    linkText: null,
    link: null,
  };
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
