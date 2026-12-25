import { Link } from '@/components/atoms/link/link';
import { useLocale, useT } from '@/i18n/server';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { league, type LeagueFighter } from '@/modules/leagues';

const COLUMNS = 'grid grid-cols-[2rem_2.5rem_1fr_auto] items-center gap-x-3 px-1 sm:px-2';

/**
 * One division of a promotion: place, name, record there, and our Elo with its margin under it.
 * Only a fighter with a page here is a link.
 */
export function LeagueTable({ fighters }: { fighters: readonly LeagueFighter[] }) {
  const { table: t } = useT().leagues;
  const locale = useLocale();
  return (
    <div className="card">
      <div aria-hidden="true" className={`kicker py-2.5 text-sm text-muted ${COLUMNS}`}>
        <span className="col-span-3">{t.fighter}</span>
        <span className="text-right">{t.elo}</span>
      </div>
      <ol>
        {fighters.map((fighter) => {
          const { rank, name, country, page, elo, margin, lastFight } = fighter;
          const row = `min-h-16 py-2.5 ${COLUMNS}`;
          const cells = (
            <>
              <span className="num text-center">{rank}</span>
              <FighterThumb
                fighter={{
                  name,
                  shortName: page?.shortName ?? name.split(' ').at(-1) ?? name,
                  country,
                  photo: page?.photo ?? null,
                }}
              />
              <span className="min-w-0">
                <span className="block text-[1.0625rem] font-bold group-hover:underline">
                  {name}
                </span>
                <span className="block text-sm text-muted">
                  {t.record(league.record(fighter), formatDay(lastFight, locale))}
                </span>
              </span>
              <span className="text-right">
                <span className="num block">{elo}</span>
                <span className="block text-sm text-muted tabular-nums">±{margin}</span>
              </span>
            </>
          );
          return (
            <li key={rank} className="border-t border-line">
              {page ? (
                <Link
                  href={paths.fighter(page.slug)}
                  className={`group -outline-offset-2 hover:bg-fill ${row}`}
                >
                  {cells}
                </Link>
              ) : (
                <div className={row}>{cells}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
