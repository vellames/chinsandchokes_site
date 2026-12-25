import { type Corner, type Round, type Takedown, story } from '@/modules/fights';
import { useT } from '@/i18n/server';

const ROUND_SECONDS = 300;
const MINUTES = [0, 1, 2, 3, 4, 5];
/** Two times closer than this would touch each other on a phone. */
const LABEL_GAP_SECONDS = 40;

const left = (second: number) => `${(100 * Math.min(second, ROUND_SECONDS)) / ROUND_SECONDS}%`;

/** The seconds whose mark gets its time written under it: each one far enough from the last one written. */
function labelled(attempts: readonly Takedown[]): ReadonlySet<number> {
  const seconds = new Set<number>();
  let last = -Infinity;
  for (const { second } of attempts) {
    if (second - last < LABEL_GAP_SECONDS) continue;
    seconds.add(second);
    last = second;
  }
  return seconds;
}

/** When each fighter tried a takedown in the round, one line per fighter, and which ones landed. */
export function TakedownTimeline({
  round,
  names,
}: {
  round: Round;
  names: Readonly<Record<Corner, string>>;
}) {
  const t = useT().fightParts.takedownTimeline;
  const { takedowns, seconds } = round;
  if (!takedowns || takedowns.length === 0 || seconds === null || seconds > ROUND_SECONDS)
    return null;
  const cutShort = seconds < ROUND_SECONDS;
  return (
    <figure className="lg:col-span-2">
      <figcaption className="text-base font-bold">{t.title}</figcaption>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted">
        <li className="flex items-center gap-2">
          <Mark landed />
          {t.landed}
        </li>
        <li className="flex items-center gap-2">
          <Mark landed={false} />
          {t.stopped}
        </li>
        {cutShort && (
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-4 w-4 bg-fill sm:h-5 sm:w-5" />
            {t.endedAt(story.clock(seconds))}
          </li>
        )}
      </ul>
      <div className="mt-4">
        {(['a', 'b'] as const).map((corner) => (
          <Line
            key={corner}
            name={names[corner]}
            attempts={takedowns.filter((attempt) => attempt.corner === corner)}
            end={cutShort ? seconds : null}
          />
        ))}
        <div
          aria-hidden="true"
          className="relative mx-3.5 h-5 text-sm text-muted sm:ml-[11.875rem]"
        >
          {MINUTES.map((minute) => (
            <span
              key={minute}
              className="absolute -translate-x-1/2"
              style={{ left: left(minute * 60) }}
            >
              {story.clock(minute * 60)}
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}

function Line({
  name,
  attempts,
  end,
}: {
  name: string;
  attempts: readonly Takedown[];
  /** The second the fight ended, when the round was cut short. */
  end: number | null;
}) {
  const t = useT().fightParts.takedownTimeline;
  const withTime = labelled(attempts);
  return (
    <div className="mb-3 sm:grid sm:grid-cols-[10rem_1fr] sm:items-center sm:gap-x-4">
      <p className="mb-1.5 flex items-baseline justify-between gap-3 sm:mb-0 sm:block">
        <span className="font-bold sm:block">{name}</span>
        <span className="text-sm text-muted">
          {attempts.length === 0
            ? t.noAttempts
            : t.tally(attempts.filter(({ landed }) => landed).length, attempts.length)}
        </span>
      </p>
      <div className="relative h-14 border-y border-line px-3.5">
        <div className="relative h-full">
          {MINUTES.map((minute) => (
            <span
              key={minute}
              aria-hidden="true"
              className="absolute inset-y-0 w-px bg-line"
              style={{ left: left(minute * 60) }}
            />
          ))}
          {end !== null && (
            <span
              aria-hidden="true"
              className="absolute inset-y-0 right-0 bg-fill"
              style={{ left: left(end) }}
            />
          )}
          {attempts.length > 0 && (
            <ol aria-label={name}>
              {attempts.map(({ second, landed }, i) => (
                <li
                  key={i}
                  title={t.attemptTitle(story.clock(second), name, landed)}
                  data-landed={landed}
                  className={`absolute top-1.5 flex -translate-x-1/2 flex-col items-center ${landed ? 'z-10' : ''}`}
                  style={{ left: left(second) }}
                >
                  <span className="sr-only">{t.attempt(story.clock(second), name, landed)}</span>
                  <Mark landed={landed} />
                  {withTime.has(second) && (
                    <span
                      aria-hidden="true"
                      data-time
                      className="mt-0.5 bg-page px-0.5 text-sm leading-5 tabular-nums"
                    >
                      {story.clock(second)}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}

/** A check on lime for a takedown that landed, a cross in an empty square for one that was stopped. */
function Mark({ landed }: { landed: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`grid h-4 w-4 shrink-0 place-items-center border sm:h-5 sm:w-5 ${landed ? 'border-charcoal bg-lime text-charcoal' : 'border-edge bg-page text-ink'}`}
    >
      <svg
        viewBox="0 0 12 12"
        className="h-2.5 w-2.5 sm:h-3 sm:w-3"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path d={landed ? 'M1.5 6.5 4.5 9.5 10.5 2.5' : 'M2 2 10 10M10 2 2 10'} />
      </svg>
    </span>
  );
}
