import Link from 'next/link';
import { type DivisionEras, eras as era, type Reign } from '@/modules/fights';
import { paths } from '@/lib/site';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';

const COLUMNS = 'sm:grid-cols-[6.5rem_minmax(0,1.1fr)_5rem_6.5rem_minmax(0,1.4fr)_1.5rem]';

const points = (n: number) => `${n} ${n === 1 ? 'point' : 'points'}`;
const span = ({ from, to }: Reign) => (from === to ? String(from) : `${from} to ${to}`);
const short = ({ from, to }: Reign) =>
  from === to ? String(from) : `${from}–${String(to).slice(2)}`;

/**
 * Every spell as our No. 1 of a division, newest first: one line per fighter instead of one per year. A line
 * opens (a `<details>`, no script) to show each year of it.
 */
export function ReignList({ division }: { division: DivisionEras }) {
  const stories = era.reignStories(division);
  return (
    <div className="card">
      <div
        aria-hidden="true"
        className={`hidden gap-x-4 border-b border-line py-2.5 text-sm text-muted sm:grid ${COLUMNS}`}
      >
        <span>Years</span>
        <span>Our No. 1</span>
        <span className="text-right">Best Elo</span>
        <span className="text-right">Widest lead</span>
        <span>Last title fight</span>
      </div>
      <ol aria-label={`${division.name}: every No. 1`}>
        {stories.map((story) => {
          const { fighter, from, years, bestElo, widestLead, others } = story;
          return (
            <li key={`${fighter.slug}-${from}`} className="-mb-px border-b border-line">
              <details className="group">
                <summary
                  className={`grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_1.5rem] items-center gap-x-4 gap-y-1.5 py-3 hover:bg-fill [&::-webkit-details-marker]:hidden ${COLUMNS}`}
                >
                  <span className="flex items-baseline gap-2 sm:flex-col sm:gap-0.5">
                    <span className="num text-2xl">{short(story)}</span>
                    <span className="text-sm text-muted">
                      {years === 1 ? '1 year' : `${years} years`}
                    </span>
                  </span>
                  <span className="flex items-center gap-3 max-sm:col-start-1">
                    <FighterThumb fighter={fighter} />
                    <span className="flex min-w-0 flex-col items-start gap-1">
                      <Link
                        href={paths.fighter(fighter.slug)}
                        className="font-bold hover:underline"
                      >
                        {fighter.name}
                      </Link>
                      {story.era && (
                        <span className="kicker bg-lime px-2 text-sm text-charcoal">Era</span>
                      )}
                    </span>
                  </span>
                  <span className="max-sm:col-start-1 sm:text-right">
                    <span className="text-sm text-muted sm:hidden">Best Elo </span>
                    <span className="num text-2xl max-sm:text-lg">{bestElo}</span>
                  </span>
                  <span className="tabular-nums max-sm:col-start-1 sm:text-right">
                    {widestLead !== null && (
                      <>
                        <span className="text-sm text-muted sm:hidden">Widest lead </span>
                        {points(widestLead)}
                      </>
                    )}
                  </span>
                  <span
                    className={`max-sm:col-start-1 ${others.length > 0 ? 'font-semibold' : 'text-muted'}`}
                  >
                    <span className="text-sm font-normal text-muted sm:hidden">
                      Last title fight:{' '}
                    </span>
                    {era.titleNote(story)}
                  </span>
                  <span
                    aria-hidden="true"
                    className="num text-2xl max-sm:col-start-2 max-sm:row-start-1 group-open:hidden"
                  >
                    +
                  </span>
                  <span
                    aria-hidden="true"
                    className="num hidden text-2xl max-sm:col-start-2 max-sm:row-start-1 group-open:block"
                  >
                    −
                  </span>
                  <span className="sr-only">
                    Show each year of {fighter.name}, {span(story)}
                  </span>
                </summary>
                <div className="mb-4 border-l-[3px] border-ink pl-4 sm:ml-[6.5rem]">
                  <table
                    aria-label={`${fighter.name}, ${span(story)}, year by year`}
                    className="w-full text-left text-sm"
                  >
                    <thead className="text-muted [&_th]:pb-1 [&_th]:font-normal">
                      <tr>
                        <th scope="col">Year</th>
                        <th scope="col">Elo</th>
                        <th scope="col">Lead over our No. 2</th>
                        <th scope="col">Last title fight</th>
                      </tr>
                    </thead>
                    <tbody>
                      {story.span.map(({ year, first, lead, belt, differs }) => (
                        <tr key={year} className="border-t border-line first:border-t-0">
                          <th scope="row" className="py-2 pr-3 font-semibold whitespace-nowrap">
                            End of {year}
                          </th>
                          <td className="py-2 pr-3 tabular-nums">{first.elo}</td>
                          <td className="py-2 pr-3 tabular-nums">
                            {lead !== null && points(lead)}
                          </td>
                          <td className={`py-2 ${differs ? 'font-semibold' : 'text-muted'}`}>
                            {!belt ? 'No title fight yet' : differs ? belt.name : 'Same fighter'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
