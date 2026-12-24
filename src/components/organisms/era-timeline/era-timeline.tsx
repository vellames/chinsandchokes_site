import type { DivisionEras } from '@/modules/fights';
import { useT } from '@/i18n/server';
import { EraStrip, EraStripLegend } from '@/components/molecules/era-strip/era-strip';

/** A year gets its number under the strip every five years, and at both ends when there is room. */
const TICK = 5;

/**
 * A division's whole history on one line: who was our No. 1 each year, the eras named over their years, and under
 * it whether that fighter had also won the last title fight. Never "the champion": the data has no vacated belts.
 */
export function EraTimeline({ division }: { division: DivisionEras }) {
  const { eraTimeline: t, shared } = useT().profileParts;
  const { years, eras } = division;
  const from = years[0]?.year;
  const to = years.at(-1)?.year;
  if (from === undefined || to === undefined) return null;
  const span = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const columns = { gridTemplateColumns: `repeat(${span.length}, minmax(0, 1fr))` };
  const ticked = (year: number) =>
    year === to || year === from || ((year - from) % TICK === 0 && to - year >= TICK);
  return (
    <div className="card pt-4 pb-5">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-1.5">
        <span />
        <div aria-hidden="true" className="kicker grid gap-0.5 max-sm:hidden" style={columns}>
          {eras.map(({ fighter, from: start, years: length }) => (
            <span
              key={`${fighter.slug}-${start}`}
              style={{ gridColumn: `${start - from + 1} / span ${length}` }}
              className="truncate border-b-2 border-ink pb-0.5"
            >
              {fighter.shortName}
            </span>
          ))}
        </div>
        <div className="flex flex-col gap-1.5 text-sm font-semibold max-sm:hidden">
          <span className="flex h-7 items-center">{shared.ourNo1}</span>
          <span className="flex h-4 items-center">{shared.lastTitleFight}</span>
        </div>
        <EraStrip division={division} from={from} to={to} titles className="max-sm:col-span-2" />
        <span className="max-sm:hidden" />
        <div
          aria-hidden="true"
          className="grid gap-0.5 text-sm text-muted tabular-nums max-sm:col-span-2"
          style={columns}
        >
          {span.map((year) => (
            <span
              key={year}
              className={`flex whitespace-nowrap ${year === to ? 'justify-end' : ''}`}
            >
              {ticked(year) && year}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm text-muted sm:hidden">{t.rows}</p>
      <div className="mt-4">
        <EraStripLegend titles />
      </div>
    </div>
  );
}
