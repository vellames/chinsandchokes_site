import { Link } from '@/components/atoms/link/link';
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
import type { Locale } from '@/core/locale';
import type { Messages } from '@/i18n/messages';
import { rich } from '@/i18n/rich';
import { useLocale, useT } from '@/i18n/server';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { EloChange } from '@/components/atoms/elo-change/elo-change';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ResultBadge } from '@/components/atoms/result-badge/result-badge';
import { CareerFilter } from '@/components/organisms/career-filter/career-filter';
import { EloReasonText } from '@/components/molecules/elo-reason/elo-reason';

type Words = Messages['profileParts'];

const METHOD = {
  decision: 'decision',
  ko_tko: 'koTko',
  submission: 'submission',
  dq: 'disqualification',
} as const satisfies Record<BoutMethod, keyof Words['shared']['methods']>;

/** Some fighters list many gyms for one year; the most likely come first. */
const TEAMS = 2;

/**
 * Every professional fight of a career, newest first, as a ruled table. The ones we rate show the points and open
 * to say why. `stays` are the gyms of the fighter, to say the team of each night; `name` because the row shows the
 * opponent. `between` has the moves with no fight (career.movesBetween), so the numbers add up from one row to the next;
 * they only show in the whole career, where the next fight is the next row. After `recent` fights the list folds.
 */
export function CareerList({
  entries,
  between,
  stays,
  name,
  recent,
}: {
  entries: readonly CareerEntry[];
  between: ReadonlyMap<string, RatingChange>;
  stays: readonly Stint[];
  name: string;
  recent: number;
}) {
  const { profileParts: words, fighter } = useT();
  const t = words.careerList;
  const locale = useLocale();
  const views = career.views(entries, locale);
  const rated = entries.some((item) => item.kind === 'fight' && item.entry.elo);
  return (
    <CareerFilter
      views={views.map(({ key, label, entries: cut }) => ({ key, label, count: cut.length }))}
      recent={recent}
      older={fighter.fights.older(entries.length - recent)}
      head={
        <div
          aria-hidden="true"
          data-testid="career-head"
          className="career-columns hidden border-b border-line py-2.5 text-sm font-semibold text-muted lg:grid"
        >
          <span />
          <span>{t.opponent}</span>
          <span>{t.howAndWhere}</span>
          {rated && <span className="text-right">{t.points}</span>}
          {rated && <span className="text-right">{t.eloAfter}</span>}
        </div>
      }
      rows={entries.map((item) => {
        const row =
          item.kind === 'fight'
            ? fromFight(item.entry, words, locale)
            : fromBout(item.entry, words);
        const day = formatDay(item.date, locale);
        const change = row.elo && rating.difference(row.elo);
        const idle = between.get(row.key);
        const teams = gyms.teamsOn(stays, item.date).slice(0, TEAMS);
        return {
          key: row.key,
          cuts: views.filter((view) => view.entries.includes(item)).map((view) => view.key),
          content: (
            <>
              <ResultBadge result={row.result} className="-skew-x-[10deg]" />
              <div className="flex min-w-0 items-center gap-3">
                <FighterThumb fighter={row.opponent} />
                <div className="min-w-0">
                  <p className="font-bold">
                    {row.opponent.slug ? (
                      <Link href={paths.fighter(row.opponent.slug)} className="hover:underline">
                        {row.opponent.name}
                      </Link>
                    ) : (
                      row.opponent.name
                    )}
                  </p>
                  {row.opponentElo !== null && (
                    <p className="text-sm text-muted">{t.opponentElo(row.opponentElo)}</p>
                  )}
                </div>
              </div>
              <div className="career-night">
                {(row.how || row.title) && (
                  <p className="flex flex-wrap items-center gap-x-2.5 text-[0.9375rem]">
                    {row.how && <span>{row.how}</span>}
                    {row.title && (
                      <span className="kicker border border-edge px-1.5 text-sm text-muted">
                        {t.title}
                      </span>
                    )}
                  </p>
                )}
                <p className="text-sm text-muted">{t.where(row.event, day)}</p>
                {row.ai && (
                  <p className="text-sm text-muted">
                    {rich(t.aiJudge(row.ai), {
                      card: (card) => <b className="font-semibold text-ink">{card}</b>,
                    })}
                    {row.disagrees && (
                      <span className="ml-2 bg-lime px-2 py-0.5 font-semibold text-charcoal">
                        {t.differentWinner}
                      </span>
                    )}
                  </p>
                )}
                {teams.length > 0 && (
                  <p className="text-sm text-muted">
                    {t.trainedAt(
                      name,
                      teams.map((team) => gyms.teamText(team, locale)),
                    )}
                  </p>
                )}
              </div>
              {row.elo && change !== null && (
                <p className="col-start-3 row-start-1 flex flex-col items-end gap-1 lg:contents">
                  <span className="lg:col-start-4 lg:row-start-1 lg:text-right">
                    <EloChange change={change} className="num -skew-x-6 px-2.5 text-2xl" />
                  </span>
                  <span className="text-right lg:col-start-5 lg:row-start-1">
                    {rich(t.eloChange(row.elo.before, row.elo.after), {
                      sr: (text) => <span className="sr-only">{text}</span>,
                      elo: (elo) => <span className="num block">{elo}</span>,
                    })}
                    {idle && (
                      <span className="hidden text-sm text-muted group-data-[cut=all]/career:block">
                        {t.beforeNext(rating.signed(rating.difference(idle)))}
                      </span>
                    )}
                  </span>
                </p>
              )}
              {(row.reason || row.link) && (
                <div className="col-span-full flex flex-wrap items-start gap-x-6 lg:contents">
                  {row.reason && change !== null && (
                    <details className="group career-why">
                      <summary className="link career-why-button">
                        <svg
                          viewBox="0 0 12 12"
                          aria-hidden="true"
                          className="career-arrow group-open:rotate-90"
                        >
                          <path d="m4 1.5 4.5 4.5L4 10.5" />
                        </svg>
                        {rich(t.why(rating.signed(change), row.opponent.name), {
                          sr: (text) => <span className="sr-only">{text}</span>,
                        })}
                      </summary>
                      <div className="mb-3 bg-fill p-4 sm:p-5">
                        <EloReasonText reason={row.reason} name={row.me} />
                      </div>
                    </details>
                  )}
                  {row.link && (
                    <Link
                      href={row.link}
                      aria-label={t.linkLabel(row.linkText, row.opponent.name, day)}
                      className="link inline-flex min-h-11 items-center text-sm lg:col-start-7 lg:row-start-1"
                    >
                      {row.linkText}
                    </Link>
                  )}
                </div>
              )}
            </>
          ),
        };
      })}
    />
  );
}

type Analysed = Extract<CareerEntry, { kind: 'fight' }>['entry'];
type Bout = Extract<CareerEntry, { kind: 'bout' }>['entry'];

/** How a fight ended and, when it didn't go the distance, in which round and at what time. */
function how(
  t: Words['careerList'],
  method: string | null,
  round: number | null,
  second: number | null,
  showTime: boolean,
): string {
  return t.ending(
    method,
    showTime && round ? round : null,
    second === null ? null : story.clock(second),
  );
}

function fromFight(entry: Analysed, { careerList: t, shared }: Words, locale: Locale) {
  const { fight, corner } = entry;
  const method = career.methodOf(fight.method);
  const name = scoring.isDecision(fight.method)
    ? t.decision(story.decisionName(fight.method, locale))
    : method && shared.methods[METHOD[method]];
  return {
    key: fight.id,
    result: career.resultOf(entry),
    me: story.names(fight.fighters)[corner],
    opponent: fight.fighters[scoring.other(corner)],
    event: fight.event.name,
    title: fight.isTitle,
    how: how(t, name, fight.endRound, fight.endSecond, !scoring.wentToCards(fight.method)),
    ai: story.aiLine(fight, locale),
    elo: entry.elo,
    opponentElo: fight.elo?.sides[scoring.other(corner)]?.before ?? null,
    reason: eloReason(fight, corner, locale),
    disagrees: fight.aiDisagrees,
    linkText: entry.rounds.length > 0 ? t.roundByRound : t.seeFight,
    link: paths.fight(fight.event.slug, fight.slug),
  };
}

function fromBout(bout: Bout, { careerList: t, shared }: Words) {
  return {
    key: `${bout.date}-${bout.opponent.name}`,
    result: bout.result,
    me: '',
    opponent: bout.opponent,
    event: bout.eventName,
    title: false,
    how: how(
      t,
      bout.method && shared.methods[METHOD[bout.method]],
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
