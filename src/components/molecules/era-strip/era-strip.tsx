import type { CSSProperties } from 'react';
import { type DivisionEras, eras as era } from '@/modules/fights';

const YEAR = {
  era: 'bg-mark',
  other: 'bg-edge',
  empty: '',
} as const;

const TITLE = {
  same: 'bg-ink',
  other: '',
  none: 'border border-edge',
  empty: '',
} as const;

/** Stripes for "someone else had won the last title fight": told apart from the full square by more than its color. */
const HATCH: CSSProperties = {
  backgroundImage: 'repeating-linear-gradient(135deg, var(--color-ink) 0 2px, transparent 2px 5px)',
};

/**
 * A division as one square per year: an era or not on top and, with `titles`, whether our No. 1 had also won the
 * last title fight under it. `from` and `to` are the years of the first and last squares, so several strips line up.
 * It is one picture for a screen reader: the lists next to it say the same, name by name.
 */
export function EraStrip({
  division,
  from,
  to,
  titles = false,
  className = '',
}: {
  division: Pick<DivisionEras, 'name' | 'years' | 'reigns'>;
  from: number;
  to: number;
  titles?: boolean;
  className?: string;
}) {
  const span = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const columns = { gridTemplateColumns: `repeat(${span.length}, minmax(0, 1fr))` };
  const inEra = (year: number) =>
    division.reigns.some((r) => r.years >= era.ERA_YEARS && r.from <= year && year <= r.to);
  const of = (year: number) => division.years.find((y) => y.year === year);
  return (
    <div
      role="img"
      aria-label={`${division.name}, ${from} to ${to}: our No. 1 of each year, with the eras marked${
        titles ? ', and whether the same fighter had won the last title fight' : ''
      }`}
      className={`flex flex-col gap-1.5 ${className}`}
    >
      <div className="grid h-7 gap-0.5" style={columns}>
        {span.map((year) => {
          const kind = !of(year) ? 'empty' : inEra(year) ? 'era' : 'other';
          return <span key={year} data-year={kind} className={YEAR[kind]} />;
        })}
      </div>
      {titles && (
        <div className="grid h-4 gap-0.5" style={columns}>
          {span.map((year) => {
            const at = of(year);
            const kind = !at ? 'empty' : !at.belt ? 'none' : at.differs ? 'other' : 'same';
            return (
              <span
                key={year}
                data-title={kind}
                className={TITLE[kind]}
                style={kind === 'other' ? HATCH : undefined}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

/** The squares of an `EraStrip`, said in words. */
export function EraStripLegend({ titles = false }: { titles?: boolean }) {
  const items = [
    { className: YEAR.era, text: `An era: our No. 1 for ${era.ERA_YEARS} years or more in a row` },
    { className: YEAR.other, text: 'Our No. 1 for 1 or 2 years' },
    ...(titles
      ? [
          { className: TITLE.same, text: 'The same fighter had won the last title fight' },
          { className: TITLE.other, style: HATCH, text: 'Someone else had' },
          { className: TITLE.none, text: 'No title fight yet' },
        ]
      : []),
  ];
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
      {items.map(({ className, text, ...rest }) => (
        <li key={text} className="flex items-center gap-2">
          <span aria-hidden="true" className={`h-3.5 w-5 shrink-0 ${className}`} {...rest} />
          {text}
        </li>
      ))}
    </ul>
  );
}
