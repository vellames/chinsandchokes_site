import type { DayRanking } from '@/modules/fights';
import { useT } from '@/i18n/server';

/** Our No. 1 on the same date of every year, on one line, with the year on the page lit. Made for a dark band. */
export function LeaderBar({ runs, year }: { runs: DayRanking['runs']; year: number }) {
  const t = useT().timeMachine.bar;
  const [first, last] = [runs[0]?.from, runs.at(-1)?.to];
  if (first === undefined || last === undefined) return null;
  const count = last - first + 1;
  const columns = { gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` };
  const isIn = year >= first && year <= last;
  /** The middle of the year's column, as a share of the bar. */
  const at = ((year - first + 0.5) / count) * 100;
  return (
    <div>
      <h2 id="leader-bar" className="kicker text-muted">
        {t.title}
      </h2>
      <div className="relative mt-3">
        <ol aria-labelledby="leader-bar" className="grid gap-0.5" style={columns}>
          {runs.map(({ fighter, from, to, years }) => {
            const on = year >= from && year <= to;
            return (
              <li
                key={from}
                title={t.run(fighter.name, from, to)}
                style={{ gridColumn: `${from - first + 1} / span ${years}` }}
                className={`flex h-14 min-w-0 items-center justify-center px-1 text-sm font-bold ${on ? 'bg-lime text-charcoal' : 'bg-fill'}`}
              >
                <span className="sr-only">{t.run(fighter.name, from, to)}</span>
                {years > 1 && (
                  <span
                    aria-hidden="true"
                    className={`truncate ${on && years > 2 ? '' : 'max-sm:hidden'}`}
                  >
                    {fighter.shortName}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
        {isIn && (
          <span
            aria-hidden="true"
            className="absolute -top-2.5 -bottom-2.5 w-1 -translate-x-1/2 bg-ink"
            style={{ left: `${at}%` }}
          />
        )}
      </div>
      <div
        aria-hidden="true"
        className="relative mt-3.5 flex h-8 justify-between text-sm text-muted"
      >
        <span className={isIn && at < 12 ? 'invisible' : ''}>{first}</span>
        <span className={isIn && at > 88 ? 'invisible' : ''}>{last}</span>
        {isIn && (
          <span
            className="num absolute top-0 text-ink"
            style={{
              left: `${at}%`,
              transform: `translateX(-${at < 4 ? 0 : at > 96 ? 100 : 50}%)`,
            }}
          >
            {year}
          </span>
        )}
      </div>
    </div>
  );
}
