import Link from 'next/link';
import { type DivisionEras, eras as era, type Reign } from '@/modules/fights';
import { initials } from '@/lib/initials';
import { paths } from '@/lib/site';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';

const span = ({ from, to }: Reign) => (from === to ? String(from) : `${from} to ${to}`);

/**
 * A division year by year. The strip shows the reigns at a glance and is hidden from screen readers:
 * the table under it says the same, name by name.
 */
export function EraTimeline({ division }: { division: DivisionEras }) {
  const { years, reigns, belts, name } = division;
  const first = years[0]?.year ?? 0;
  const columns = { gridTemplateColumns: `repeat(${years.length}, minmax(2.75rem, 1fr))` };
  const widest = Math.max(1, ...years.map((y) => y.lead ?? 0));
  const blocks = (list: readonly Reign[], eras: boolean) =>
    list.map((reign, i) => {
      const marked = eras && reign.years >= era.ERA_YEARS;
      return (
        <span
          key={`${reign.fighter.slug}-${reign.from}`}
          title={`${reign.fighter.name}, ${span(reign)}`}
          data-era={marked}
          style={{ gridColumn: `${reign.from - first + 1} / span ${reign.years}` }}
          className={`flex h-11 items-center overflow-hidden rounded-md px-2 text-sm font-semibold whitespace-nowrap ${
            marked
              ? 'bg-lime text-charcoal'
              : i % 2 === 0
                ? 'bg-tile text-bone'
                : 'bg-fill text-ink'
          }`}
        >
          {reign.years > 1 ? reign.fighter.shortName : initials(reign.fighter)}
        </span>
      );
    });
  return (
    <>
      <div className="card overflow-x-auto p-4 sm:p-5">
        <div
          data-testid="era-strip"
          aria-hidden="true"
          className="grid min-w-max grid-cols-[9.5rem_1fr] items-center gap-x-3 gap-y-2"
        >
          <span className="text-sm text-muted">End of year</span>
          <div className="grid gap-1" style={columns}>
            {years.map(({ year }) => (
              <span key={year} className="text-center text-sm text-muted tabular-nums">
                ’{String(year).slice(2)}
              </span>
            ))}
          </div>
          <span className="font-semibold">Our Elo No. 1</span>
          <div className="grid gap-1" style={columns}>
            {blocks(reigns, true)}
          </div>
          <span className="font-semibold">Last title-fight winner</span>
          <div className="grid gap-1" style={columns}>
            {blocks(belts, false)}
          </div>
          <span className="text-sm text-muted">They differ</span>
          <div className="grid gap-1" style={columns}>
            {years.map(({ year, differs }) => (
              <span key={year} className={`h-1.5 rounded-full ${differs ? 'bg-ink' : ''}`} />
            ))}
          </div>
          <span className="self-end text-sm text-muted">Lead over our No. 2</span>
          <div className="grid h-16 items-end gap-1" style={columns}>
            {years.map(({ year, lead }) => (
              <span
                key={year}
                className="rounded-t-sm bg-edge"
                style={{ height: `${lead ? Math.max(4, Math.round((100 * lead) / widest)) : 0}%` }}
              />
            ))}
          </div>
        </div>
        <p className="mt-4 flex items-center gap-2 text-sm text-muted">
          <span aria-hidden="true" className="size-3 rounded-sm bg-lime" />
          An era: our No. 1 for {era.ERA_YEARS} years or more in a row
        </p>
      </div>
      <div className="card mt-6 overflow-x-auto">
        <table aria-label={`${name}, year by year`} className="w-full min-w-xl text-left">
          <thead>
            <tr className="text-sm text-muted">
              <th scope="col" className="px-4 py-3 font-normal">
                Year
              </th>
              <th scope="col" className="py-3 font-normal">
                Our Elo No. 1
              </th>
              <th scope="col" className="px-4 py-3 text-right font-normal">
                Elo
              </th>
              <th scope="col" className="px-4 py-3 text-right font-normal">
                Lead over No. 2
              </th>
              <th scope="col" className="py-3 font-normal">
                Last title-fight winner
              </th>
              <th scope="col" className="px-4 py-3 font-normal">
                Same name?
              </th>
            </tr>
          </thead>
          <tbody>
            {[...years].reverse().map(({ year, first: top, lead, belt, differs }) => (
              <tr key={year} className="border-t border-line">
                <th scope="row" className="px-4 py-2.5 font-normal text-muted tabular-nums">
                  {year}
                </th>
                <td className="py-2.5">
                  <span className="flex items-center gap-3">
                    <FighterThumb fighter={top.fighter} />
                    <Link
                      href={paths.fighter(top.fighter.slug)}
                      className="font-semibold hover:underline"
                    >
                      {top.fighter.name}
                    </Link>
                  </span>
                </td>
                <td className="px-4 py-2.5 text-right text-lg font-bold tabular-nums">{top.elo}</td>
                <td className="px-4 py-2.5 text-right text-muted tabular-nums">
                  {lead !== null && `${lead} ${lead === 1 ? 'point' : 'points'}`}
                </td>
                {belt ? (
                  <>
                    <td className={`py-2.5 ${differs ? 'font-semibold' : 'text-muted'}`}>
                      <Link href={paths.fighter(belt.slug)} className="hover:underline">
                        {belt.name}
                      </Link>
                    </td>
                    <td className={`px-4 py-2.5 ${differs ? 'font-semibold' : 'text-muted'}`}>
                      {differs ? 'No' : 'Yes'}
                    </td>
                  </>
                ) : (
                  <td colSpan={2} className="py-2.5 text-muted">
                    No title fight yet
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
