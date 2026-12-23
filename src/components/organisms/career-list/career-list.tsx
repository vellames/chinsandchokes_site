import Link from 'next/link';
import { Fragment } from 'react';
import {
  type BoutMethod,
  career,
  type CareerEntry,
  eloReason,
  gyms,
  rating,
  type RatingChange,
  scoring,
  type Stint,
  story,
} from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { EloChange } from '@/components/atoms/elo-change/elo-change';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ResultBadge } from '@/components/atoms/result-badge/result-badge';
import { EloReasonText } from '@/components/molecules/elo-reason/elo-reason';

const METHOD: Record<BoutMethod, string> = {
  decision: 'Decision',
  ko_tko: 'KO/TKO',
  submission: 'Submission',
  dq: 'Disqualification',
};

/** Some fighters list many gyms for one year; the most likely come first. */
const TEAMS = 2;

/**
 * Every professional fight of a career, newest first. The ones we rate show the points and open to say why.
 * `stays` are the gyms of the fighter, to say the team of each night; `name` because the row shows the opponent.
 * `between` has the moves with no fight (career.movesBetween), so the numbers add up from one row to the next.
 */
export function CareerList({
  entries,
  between,
  stays,
  name,
}: {
  entries: readonly CareerEntry[];
  between: ReadonlyMap<string, RatingChange>;
  stays: readonly Stint[];
  name: string;
}) {
  return (
    <ul className="card">
      {entries.map((item) => {
        const row = item.kind === 'fight' ? fromFight(item.entry) : fromBout(item.entry);
        const change = row.elo && rating.difference(row.elo);
        const idle = between.get(row.key);
        const teams = gyms.teamsOn(stays, item.date).slice(0, TEAMS);
        return (
          <Fragment key={row.key}>
            <li className="border-t border-line px-4 py-3 first:border-t-0">
              <div className="flex items-center gap-3">
                <ResultBadge result={row.result} />
                <FighterThumb fighter={row.opponent} />
                <div className="min-w-0 grow">
                  <p className="font-semibold">
                    {row.opponent.slug ? (
                      <Link href={paths.fighter(row.opponent.slug)} className="hover:underline">
                        {row.opponent.name}
                      </Link>
                    ) : (
                      row.opponent.name
                    )}
                  </p>
                  <p className="text-sm text-muted">
                    {[row.how, [row.event, formatDay(item.date)].filter(Boolean).join(', ')]
                      .filter(Boolean)
                      .join('. ')}
                  </p>
                  {row.opponentElo !== null && (
                    <p className="text-sm text-muted">
                      {row.opponent.name} had an Elo of{' '}
                      <span className="font-semibold text-ink tabular-nums">{row.opponentElo}</span>{' '}
                      that night
                    </p>
                  )}
                  {teams.length > 0 && (
                    <p className="text-sm text-muted">
                      {name} trained at {teams.map(gyms.teamText).join(', ')}
                    </p>
                  )}
                </div>
                {row.elo && change !== null && (
                  <p className="flex shrink-0 flex-col items-end sm:flex-row sm:items-center sm:gap-4">
                    <EloChange change={change} />
                    <span className="text-sm text-muted tabular-nums sm:w-28 sm:text-right sm:text-base">
                      <span className="sr-only">, from </span>
                      {row.elo.before} <span aria-hidden="true">→</span>
                      <span className="sr-only">to</span>{' '}
                      <span className="text-ink">{row.elo.after}</span>
                    </span>
                  </p>
                )}
              </div>
              {(row.reason || row.link) && (
                <div className="flex flex-wrap items-start gap-x-6 sm:pl-[5.75rem]">
                  {row.reason && change !== null && (
                    <details className="group min-w-0 open:basis-full">
                      <summary className="link flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-sm [&::-webkit-details-marker]:hidden">
                        <svg
                          viewBox="0 0 12 12"
                          aria-hidden="true"
                          className="size-3 fill-none stroke-current stroke-2 transition-transform group-open:rotate-90"
                        >
                          <path d="m4 1.5 4.5 4.5L4 10.5" />
                        </svg>
                        Why {rating.signed(change)}
                        <span className="sr-only"> against {row.opponent.name}</span>
                      </summary>
                      <div className="mb-3 rounded-lg bg-fill p-4 sm:p-5">
                        <EloReasonText reason={row.reason} name={row.me} />
                      </div>
                    </details>
                  )}
                  {row.link && (
                    <Link
                      href={row.link}
                      aria-label={`${row.linkText}: ${row.opponent.name}, ${formatDay(item.date)}`}
                      className="link inline-flex min-h-11 items-center text-sm"
                    >
                      {row.linkText}
                    </Link>
                  )}
                  {row.ai && (
                    <p className="flex min-h-11 items-center text-sm text-muted">
                      <span>
                        Our AI judge: <b className="font-semibold text-ink">{row.ai}</b>
                        {row.disagrees && (
                          <span className="ml-2 rounded-md bg-lime px-2 py-0.5 font-semibold text-charcoal">
                            Different winner
                          </span>
                        )}
                      </span>
                    </p>
                  )}
                </div>
              )}
            </li>
            {idle && (
              <li className="flex items-center justify-between gap-4 border-t border-line bg-fill px-4 py-2 text-sm text-muted">
                <span>Between fights, as past opponents won or lost</span>
                <span className="flex shrink-0 flex-col items-end tabular-nums sm:flex-row sm:gap-4">
                  <span className="font-semibold">{rating.signed(rating.difference(idle))}</span>
                  <span className="sm:w-28 sm:text-right">
                    {idle.before} <span aria-hidden="true">→</span>
                    <span className="sr-only">to</span> {idle.after}
                  </span>
                </span>
              </li>
            )}
          </Fragment>
        );
      })}
    </ul>
  );
}

type Analysed = Extract<CareerEntry, { kind: 'fight' }>['entry'];
type Bout = Extract<CareerEntry, { kind: 'bout' }>['entry'];

function how(
  method: string | null,
  round: number | null,
  second: number | null,
  showTime: boolean,
): string {
  const when =
    showTime && round
      ? `${method ? 'round' : 'Round'} ${round}${second !== null ? `, ${story.clock(second)}` : ''}`
      : null;
  return [method, when].filter(Boolean).join(', ');
}

function fromFight(entry: Analysed) {
  const { fight, corner } = entry;
  const method = career.methodOf(fight.method);
  const name = scoring.isDecision(fight.method)
    ? capitalize(story.decisionName(fight.method))
    : method && METHOD[method];
  return {
    key: fight.id,
    result: career.resultOf(entry),
    me: story.names(fight.fighters)[corner],
    opponent: fight.fighters[scoring.other(corner)],
    event: `${fight.event.name}${fight.isTitle ? ' (title fight)' : ''}`,
    how: how(name, fight.endRound, fight.endSecond, !scoring.wentToCards(fight.method)),
    ai: story.aiLine(fight),
    elo: entry.elo,
    opponentElo: fight.elo?.sides[scoring.other(corner)]?.before ?? null,
    reason: eloReason(fight, corner),
    disagrees: fight.aiDisagrees,
    linkText: entry.rounds.length > 0 ? 'Round by round' : 'See the fight',
    link: paths.fight(fight.event.slug, fight.slug),
  };
}

function fromBout(bout: Bout) {
  return {
    key: `${bout.date}-${bout.opponent.name}`,
    result: bout.result,
    me: '',
    opponent: bout.opponent,
    event: bout.eventName,
    how: how(
      bout.method && METHOD[bout.method],
      bout.endRound,
      bout.endSecond,
      bout.method !== null && bout.method !== 'decision',
    ),
    ai: null,
    elo: null,
    opponentElo: null,
    reason: null,
    disagrees: false,
    linkText: null,
    link: null,
  };
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
