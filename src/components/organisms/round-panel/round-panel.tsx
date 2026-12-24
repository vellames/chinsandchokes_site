import { type Corner, type Fight, type Round, story } from '@/modules/fights';
import { rich } from '@/i18n/rich';
import { useLocale, useT } from '@/i18n/server';

export function RoundPanel({ fight, round }: { fight: Fight; round: Round }) {
  const { common, roundPanel: t } = useT().fightParts;
  const locale = useLocale();
  const names = story.names(fight.fighters);
  const { a, b } = round.stats;
  const rows = [
    { label: common.stats.head, a: a.headLanded, b: b.headLanded },
    { label: common.stats.body, a: a.bodyLanded, b: b.bodyLanded },
    { label: common.stats.leg, a: a.legLanded, b: b.legLanded },
    { label: common.stats.takedowns, a: a.takedownsLanded, b: b.takedownsLanded },
    ...(a.controlSeconds !== null && b.controlSeconds !== null
      ? [
          {
            label: t.control,
            a: a.controlSeconds,
            b: b.controlSeconds,
            format: story.clock,
            scale: 60,
          },
        ]
      : []),
  ];
  return (
    <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.35fr]">
      <div>
        <h3 className="subtitle">{story.roundTitle(fight, round, locale)}</h3>
        <p className="mt-4 max-w-xl leading-relaxed">{story.roundText(fight, round, locale)}</p>
        {round.ai ? (
          <p className="mt-5 max-w-xl text-muted">
            {rich(
              t.aiVerdict(
                round.ai.winner && names[round.ai.winner],
                Math.round(round.ai.confidence * 100),
                round.ai.factors.map((factor) => story.factorName(factor, locale)),
              ),
              { b: (name) => <span className="font-semibold text-ink">{name}</span> },
            )}
          </p>
        ) : (
          <p className="mt-5 max-w-xl text-muted">
            {story.cutShort(fight, round.number) ? t.cutShort : t.notScored}
          </p>
        )}
      </div>
      <div>
        <div className="mb-2 flex justify-between font-bold">
          <span>{names.a}</span>
          <span>{names.b}</span>
        </div>
        <dl>
          {rows.map((row) => (
            <StatBar key={row.label} {...row} names={names} />
          ))}
        </dl>
      </div>
      <TakedownTimeline round={round} names={names} />
    </div>
  );
}

function StatBar({
  label,
  a,
  b,
  names,
  format = String,
  scale = 1,
}: {
  label: string;
  a: number;
  b: number;
  names: Readonly<Record<Corner, string>>;
  format?: (value: number) => string;
  /** The smallest value that fills a bar, so one second of control does not look like a lot. */
  scale?: number;
}) {
  const t = useT().fightParts.roundPanel;
  const max = Math.max(a, b, scale);
  return (
    <div className="grid min-h-9 grid-cols-[2.6rem_1fr_6rem_1fr_2.6rem] items-center gap-1.5 sm:gap-2.5">
      <dt className="order-3 text-center text-sm text-muted">{label}</dt>
      <dd className="order-1 text-right font-bold">
        <span className="sr-only">{t.of(names.a)}</span>
        {format(a)}
      </dd>
      <dd aria-hidden className="order-2 flex h-2.5 justify-end overflow-hidden bg-fill">
        <span className="bg-ink" style={{ width: `${(100 * a) / max}%` }} />
      </dd>
      <dd aria-hidden className="order-4 flex h-2.5 overflow-hidden bg-fill">
        <span className=" bg-edge" style={{ width: `${(100 * b) / max}%` }} />
      </dd>
      <dd className="order-5 font-bold">
        <span className="sr-only">{t.of(names.b)}</span>
        {format(b)}
      </dd>
    </div>
  );
}

const ROUND_SECONDS = 300;

function TakedownTimeline({
  round,
  names,
}: {
  round: Round;
  names: Readonly<Record<Corner, string>>;
}) {
  const t = useT().fightParts.roundPanel;
  if (
    !round.takedowns ||
    round.takedowns.length === 0 ||
    round.seconds === null ||
    round.seconds > ROUND_SECONDS
  )
    return null;
  // 4% of padding on each side keeps the first and last marks inside the frame.
  const left = (second: number) => `${4 + (92 * Math.min(second, ROUND_SECONDS)) / ROUND_SECONDS}%`;
  return (
    <figure className="lg:col-span-2">
      <figcaption className="mb-2.5 text-base font-bold">{t.takedownsByMinute}</figcaption>
      <ol className="relative h-30 bg-page" aria-label={t.takedownAttempts}>
        <li aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-line" />
        <li aria-hidden className="absolute left-2.5 top-1 text-sm text-muted">
          {names.a}
        </li>
        <li aria-hidden className="absolute bottom-1 left-2.5 text-sm text-muted">
          {names.b}
        </li>
        {round.seconds < ROUND_SECONDS && (
          <li
            aria-hidden
            className="absolute inset-y-0 right-0 bg-fill"
            style={{ left: left(round.seconds) }}
          />
        )}
        {round.takedowns.map((attempt, i) => (
          <li
            key={i}
            title={t.attemptTitle(
              story.clock(attempt.second),
              names[attempt.corner],
              attempt.landed,
            )}
            className={`absolute -ml-[7px] h-3.5 w-3.5 rotate-45 border-2 border-ink ${attempt.landed ? 'bg-ink' : 'bg-page'}`}
            style={{ left: left(attempt.second), top: attempt.corner === 'a' ? 32 : 72 }}
          >
            <span className="sr-only">
              {t.attempt(story.clock(attempt.second), names[attempt.corner], attempt.landed)}
            </span>
          </li>
        ))}
      </ol>
      <div aria-hidden className="mt-1.5 flex justify-between px-[2%] text-sm text-muted">
        {[0, 1, 2, 3, 4, 5].map((m) => (
          <span key={m}>{m}:00</span>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted">{t.legend}</p>
    </figure>
  );
}
