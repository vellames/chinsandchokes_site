import Link from 'next/link';
import { type BoutResult, career, type FighterProfile } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { ResultBadge } from '@/components/atoms/result-badge/result-badge';

const SHOWN = 5;
const AGAINST: Record<BoutResult, string> = {
  win: 'Beat',
  loss: 'Lost to',
  draw: 'Drew with',
  no_contest: 'No contest with',
};

/** How each of two fighters has been doing: their latest fights next to each other, newest first. */
export function LatestFights({
  fighters,
}: {
  fighters: readonly [FighterProfile, FighterProfile];
}) {
  const columns = fighters.map((fighter) => ({
    fighter,
    entries: career.timeline(fighter).slice(0, SHOWN),
  }));
  if (columns.every(({ entries }) => entries.length === 0)) return null;
  return (
    <section id="latest" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
      <h2 className="title">Latest fights</h2>
      <div className="mt-6 grid gap-x-12 gap-y-9 md:grid-cols-2">
        {columns.map(({ fighter, entries }) => {
          const label = `${fighter.name}, most recent first`;
          return (
            <div key={fighter.slug}>
              <h3 className="kicker border-t-[3px] border-ink py-3">{label}</h3>
              {entries.length === 0 ? (
                <p className="border-t border-line py-3 text-muted">No fights on record.</p>
              ) : (
                <ol aria-label={label}>
                  {entries.map((item, i) => {
                    const result = career.entryResult(item);
                    const text = `${AGAINST[result]} ${career.entryOpponent(item).name}`;
                    const fight = item.kind === 'fight' ? item.entry.fight : null;
                    return (
                      <li key={i} className="flex items-center gap-3.5 border-t border-line py-3">
                        <ResultBadge result={result} className="-skew-x-[10deg]" />
                        <span className={result === 'win' ? 'font-semibold' : 'text-muted'}>
                          {fight ? (
                            <Link
                              href={paths.fight(fight.event.slug, fight.slug)}
                              className="hover:underline"
                            >
                              {text}
                            </Link>
                          ) : (
                            text
                          )}
                        </span>
                        {fight?.isTitle && (
                          <span className="kicker border border-edge px-1.5 text-sm text-muted">
                            Title
                          </span>
                        )}
                        <span className="ml-auto text-sm whitespace-nowrap text-muted">
                          {formatDay(item.date)}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
