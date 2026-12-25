import { Link } from '@/components/atoms/link/link';
import { career, type FighterProfile } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { useLocale, useT } from '@/i18n/server';
import { ResultBadge } from '@/components/atoms/result-badge/result-badge';

const SHOWN = 5;

/** How each of two fighters has been doing: their latest fights next to each other, newest first. */
export function LatestFights({
  fighters,
}: {
  fighters: readonly [FighterProfile, FighterProfile];
}) {
  const { common, latestFights: t } = useT().fightParts;
  const locale = useLocale();
  const columns = fighters.map((fighter) => ({
    fighter,
    entries: career.timeline(fighter).slice(0, SHOWN),
  }));
  if (columns.every(({ entries }) => entries.length === 0)) return null;
  return (
    <section id="latest" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
      <h2 className="title">{common.latestFights}</h2>
      <div className="mt-6 grid gap-x-12 gap-y-9 md:grid-cols-2">
        {columns.map(({ fighter, entries }) => {
          const label = t.recentFirst(fighter.name);
          return (
            <div key={fighter.slug}>
              <h3 className="kicker border-t-[3px] border-ink py-3">{label}</h3>
              {entries.length === 0 ? (
                <p className="border-t border-line py-3 text-muted">{t.none}</p>
              ) : (
                <ol aria-label={label}>
                  {entries.map((item, i) => {
                    const result = career.entryResult(item);
                    const text = t.against[result](career.entryOpponent(item).name);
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
                            {t.title}
                          </span>
                        )}
                        <span className="ml-auto text-sm whitespace-nowrap text-muted">
                          {formatDay(item.date, locale)}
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
