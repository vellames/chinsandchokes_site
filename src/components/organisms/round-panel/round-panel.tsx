import { type Corner, type Fight, type Round, story } from '@/modules/fights';

export function RoundPanel({ fight, round }: { fight: Fight; round: Round }) {
  const names = story.names(fight.fighters);
  const { a, b } = round.stats;
  const rows = [
    { label: 'Head strikes', a: a.headLanded, b: b.headLanded },
    { label: 'Body strikes', a: a.bodyLanded, b: b.bodyLanded },
    { label: 'Leg strikes', a: a.legLanded, b: b.legLanded },
    { label: 'Takedowns', a: a.takedownsLanded, b: b.takedownsLanded },
    ...(a.controlSeconds !== null && b.controlSeconds !== null
      ? [
          {
            label: 'Control',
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
        <h3 className="subtitle">{story.roundTitle(fight, round)}</h3>
        <p className="mt-4 max-w-xl leading-relaxed">{story.roundText(fight, round)}</p>
        {round.ai ? (
          <p className="mt-5 max-w-xl text-muted">
            Our AI judge gave it to{' '}
            <span className="font-semibold text-ink">
              {round.ai.winner ? names[round.ai.winner] : 'neither fighter'}
            </span>{' '}
            and was {Math.round(round.ai.confidence * 100)}% sure.
            {round.ai.factors.length > 0 && ` What moved it most: ${round.ai.factors.join(', ')}.`}
          </p>
        ) : (
          <p className="mt-5 max-w-xl text-muted">
            {story.cutShort(fight, round.number)
              ? 'Judges only score rounds that finish, so this one has no score.'
              : "Our AI judge didn't score this round. It needs complete stats and five-minute rounds under today's rules."}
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
  const max = Math.max(a, b, scale);
  return (
    <div className="grid min-h-9 grid-cols-[2.6rem_1fr_6rem_1fr_2.6rem] items-center gap-1.5 sm:gap-2.5">
      <dt className="order-3 text-center text-sm text-muted">{label}</dt>
      <dd className="order-1 text-right font-bold">
        <span className="sr-only">{names.a}: </span>
        {format(a)}
      </dd>
      <dd aria-hidden className="order-2 flex h-2.5 justify-end overflow-hidden rounded bg-fill">
        <span className="bg-ink" style={{ width: `${(100 * a) / max}%` }} />
      </dd>
      <dd aria-hidden className="order-4 flex h-2.5 overflow-hidden rounded bg-fill">
        <span className="rounded-r bg-edge" style={{ width: `${(100 * b) / max}%` }} />
      </dd>
      <dd className="order-5 font-bold">
        <span className="sr-only">{names.b}: </span>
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
      <figcaption className="mb-2.5 text-base font-bold">Takedowns, minute by minute</figcaption>
      <ol className="relative h-30 rounded-lg bg-page" aria-label="Takedown attempts">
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
        {round.takedowns.map((t, i) => (
          <li
            key={i}
            title={`${story.clock(t.second)} ${names[t.corner]}, ${t.landed ? 'landed' : 'stopped'}`}
            className={`absolute -ml-[7px] h-3.5 w-3.5 rotate-45 border-2 border-ink ${t.landed ? 'bg-ink' : 'bg-page'}`}
            style={{ left: left(t.second), top: t.corner === 'a' ? 32 : 72 }}
          >
            <span className="sr-only">
              {story.clock(t.second)}: {names[t.corner]}, {t.landed ? 'landed' : 'stopped'}
            </span>
          </li>
        ))}
      </ol>
      <div aria-hidden className="mt-1.5 flex justify-between px-[2%] text-sm text-muted">
        {[0, 1, 2, 3, 4, 5].map((m) => (
          <span key={m}>{m}:00</span>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted">Filled: landed. Outline: stopped.</p>
    </figure>
  );
}
