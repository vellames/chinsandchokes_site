import { ticks } from '@/lib/chart';

const TONES = {
  main: { line: 'stroke-ink stroke-3', dot: 'bg-ink', order: 1 },
  second: { line: 'stroke-edge stroke-3', dot: 'bg-edge', order: 0 },
} as const;

export interface EloLine {
  readonly key: string;
  readonly points: readonly { readonly date: string; readonly elo: number }[];
  readonly tone: keyof typeof TONES;
}

const time = (date: string) => Date.parse(date);

/** Several careers on one chart. The names live next to it, never only in the colors. */
export function EloLines({ label, lines }: { label: string; lines: readonly EloLine[] }) {
  const all = lines.flatMap((l) => l.points);
  if (all.length === 0) return null;
  const [from, to] = [
    Math.min(...all.map((p) => time(p.date))),
    Math.max(...all.map((p) => time(p.date))),
  ];
  const grid = ticks(Math.min(...all.map((p) => p.elo)), Math.max(...all.map((p) => p.elo)));
  const [low = 0, high = 1] = [grid[0], grid.at(-1)];
  const x = (t: number) => (100 * (t - from)) / (to - from || 1);
  const y = (elo: number) => (100 * (high - elo)) / (high - low || 1);
  const [firstYear, lastYear] = [
    new Date(from).getUTCFullYear() + 1,
    new Date(to).getUTCFullYear(),
  ];
  const every = Math.max(1, Math.ceil((lastYear - firstYear) / 5));
  const years = Array.from(
    { length: Math.max(0, Math.floor((lastYear - firstYear) / every) + 1) },
    (_, i) => firstYear + i * every,
  );
  // The strongest line is drawn last, over the others.
  const drawn = [...lines].sort((p, q) => TONES[p.tone].order - TONES[q.tone].order);

  return (
    <div>
      <div className="relative mr-1.5 h-60 sm:h-80" role="img" aria-label={label}>
        {grid.map((value) => (
          <div
            key={value}
            className="absolute inset-x-0 border-t border-line"
            style={{ top: `${y(value)}%` }}
          >
            <span className="absolute bottom-0.5 left-0 text-sm text-muted">{value}</span>
          </div>
        ))}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 size-full overflow-visible"
        >
          {drawn.map(({ key, points, tone }) => (
            <polyline
              key={key}
              points={points.map((p) => `${x(time(p.date))},${y(p.elo)}`).join(' ')}
              className={`fill-none ${TONES[tone].line}`}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        {drawn.map(({ key, points, tone }) => {
          const last = points.at(-1);
          if (!last) return null;
          const place = { left: `${x(time(last.date))}%`, top: `${y(last.elo)}%` };
          return (
            <span
              key={key}
              className={`absolute size-3 -translate-1/2 rounded-full ${TONES[tone].dot}`}
              style={place}
            />
          );
        })}
      </div>
      <div className="relative mt-1.5 mr-1.5 h-5 text-sm text-muted" aria-hidden="true">
        {years.map((year) => (
          <span
            key={year}
            className="absolute -translate-x-1/2"
            style={{ left: `${x(Date.UTC(year, 0, 1))}%` }}
          >
            {year}
          </span>
        ))}
      </div>
    </div>
  );
}
