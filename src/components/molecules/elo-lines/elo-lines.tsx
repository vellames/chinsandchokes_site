import { ticks } from '@/lib/chart';

const TONES = {
  main: { line: 'stroke-ink stroke-3', dot: 'bg-ink', order: 1 },
  second: { line: 'stroke-edge stroke-3', dot: 'bg-edge', order: 0 },
} as const;

export interface EloLine {
  readonly key: string;
  readonly points: readonly { readonly date: string; readonly elo: number }[];
  readonly tone: keyof typeof TONES;
  /** Written at the end of the line with its last Elo, on screens wide enough for it. */
  readonly name?: string;
}

/** Longer than this between two rated fights and the line is dashed: nothing moved it in between. */
const IDLE = 2 * 366 * 24 * 60 * 60 * 1000;
/** The least room between two names at the ends, as a share of the height of the chart. */
const NAME_ROOM = 9;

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
  const place = (p: { date: string; elo: number }) => ({ x: x(time(p.date)), y: y(p.elo) });
  const strokes = drawn.map(({ key, points, tone }) => {
    const runs: { x: number; y: number }[][] = [];
    const idle: { from: { x: number; y: number }; to: { x: number; y: number } }[] = [];
    points.forEach((point, i) => {
      const before = points[i - 1];
      const run = runs.at(-1);
      if (before && run && time(point.date) - time(before.date) <= IDLE) run.push(place(point));
      else {
        if (before) idle.push({ from: place(before), to: place(point) });
        runs.push([place(point)]);
      }
    });
    return { key, tone, runs, idle };
  });
  // Highest end first; each name at least a line of text under the one before.
  const ends = lines
    .flatMap(({ key, name, points }) => {
      const last = points.at(-1);
      return name && last ? [{ key, name, elo: last.elo, top: y(last.elo) }] : [];
    })
    .sort((p, q) => p.top - q.top)
    .reduce<{ key: string; name: string; elo: number; top: number }[]>((placed, end) => {
      const above = placed.at(-1);
      return [...placed, above ? { ...end, top: Math.max(end.top, above.top + NAME_ROOM) } : end];
    }, []);
  const side = ends.length > 0 ? 'sm:mr-36' : '';

  return (
    <div>
      <div className={`relative mr-1.5 h-60 sm:h-80 ${side}`} role="img" aria-label={label}>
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
          {strokes.flatMap(({ key, tone, runs, idle }) => [
            ...idle.map(({ from: start, to: end }, i) => (
              <line
                key={`${key}-idle-${i}`}
                data-idle
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                className={`${TONES[tone].line} stroke-2`}
                strokeDasharray="5 6"
                vectorEffect="non-scaling-stroke"
              />
            )),
            ...runs.map((run, i) => (
              <polyline
                key={`${key}-${i}`}
                points={run.map((p) => `${p.x},${p.y}`).join(' ')}
                className={`fill-none ${TONES[tone].line}`}
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            )),
          ])}
        </svg>
        {ends.map(({ key, name, elo, top }) => (
          <span
            key={key}
            data-end
            className="absolute left-full ml-4 -translate-y-1/2 whitespace-nowrap max-sm:hidden"
            style={{ top: `${top}%` }}
          >
            <span className="num">{elo}</span> {name}
          </span>
        ))}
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
      <div className={`relative mt-1.5 mr-1.5 h-5 text-sm text-muted ${side}`} aria-hidden="true">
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
      {strokes.some(({ idle }) => idle.length > 0) && (
        <p className="mt-4 text-sm text-muted">
          Dashed: more than two years without a fight that counts for our Elo.
        </p>
      )}
    </div>
  );
}
