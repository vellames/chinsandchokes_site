import type { Metadata } from 'next';
import { Link } from '@/components/atoms/link/link';
import { FighterThumb, FightThumbs } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { getRecords, rating, scoring, story } from '@/modules/fights';
import { rich } from '@/i18n/rich';
import { getLocale, getT } from '@/i18n/server';
import { formatDay } from '@/lib/dates';
import { pageAlternates } from '@/lib/alternates';
import { paths } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await getT()).records.meta, alternates: await pageAlternates(paths.records()) };
}

export default async function RecordsPage() {
  const { peaks, upsets, years } = await getRecords();
  const { records: t, chrome } = await getT();
  const locale = await getLocale();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-5xl sm:text-7xl">{t.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        {rich(t.intro, {
          link: (words) => (
            <Link href={paths.elo()} className="link">
              {words}
            </Link>
          ),
        })}
      </p>
      <p className="mt-2">
        <Link href={paths.closest()} className="link inline-flex min-h-11 items-center">
          {chrome.footer.links.closest}
        </Link>
      </p>
      {peaks.length === 0 ? (
        <p className="mt-10 border-t border-line py-8 text-muted">{t.empty}</p>
      ) : (
        <div className="mt-12 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <section>
            <h2 className="title">{t.upsets.title}</h2>
            <p className="mt-2 mb-5 text-muted">{t.upsets.text}</p>
            <ol className="card">
              {upsets.map((fight, i) => {
                const { winner } = fight;
                const mine = winner && fight.elo?.sides[winner];
                const theirs = winner && fight.elo?.sides[scoring.other(winner)];
                if (!winner || !mine || !theirs) return null;
                return (
                  <li key={fight.id} className="-mb-px border-b border-line">
                    <Link
                      href={`${paths.fight(fight.event.slug, fight.slug)}#elo`}
                      className="group grid grid-cols-[1.75rem_auto_1fr_auto] items-center gap-x-3 px-4 py-3.5 -outline-offset-2 hover:bg-fill"
                    >
                      <span className="text-muted tabular-nums">{i + 1}</span>
                      <FightThumbs
                        fighters={[fight.fighters[winner], fight.fighters[scoring.other(winner)]]}
                      />
                      <span className="min-w-0">
                        <span className="block font-semibold group-hover:underline">
                          {t.upsets.beat(
                            fight.fighters[winner].name,
                            fight.fighters[scoring.other(winner)].name,
                          )}
                        </span>
                        <span className="block text-sm text-muted">
                          {t.upsets.where(
                            story.howItEnded(fight, locale),
                            fight.event.name,
                            formatDay(fight.event.date, locale),
                          )}
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block num">
                          {t.upsets.percent(
                            Math.round(100 * rating.winChance(mine.before, theirs.before)),
                          )}
                        </span>
                        <span className="text-sm text-muted">{t.upsets.chance}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
          <section>
            <h2 className="title">{t.peaks.title}</h2>
            <p className="mt-2 mb-5 text-muted">{t.peaks.text}</p>
            <ol className="card">
              {peaks.map(({ fighter, elo, date, eventName }, i) => (
                <li key={fighter.slug} className="-mb-px border-b border-line">
                  <Link
                    href={paths.fighter(fighter.slug)}
                    className="group grid grid-cols-[1.75rem_auto_1fr_auto] items-center gap-x-3 px-4 py-3.5 -outline-offset-2 hover:bg-fill"
                  >
                    <span className="text-muted tabular-nums">{i + 1}</span>
                    <FighterThumb fighter={fighter} />
                    <span className="min-w-0">
                      <span className="block font-semibold group-hover:underline">
                        {fighter.name}
                      </span>
                      <span className="block text-sm text-muted">
                        {t.peaks.after(eventName, formatDay(date, locale))}
                      </span>
                    </span>
                    <span className="num">{elo}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
          <section className="lg:col-span-2">
            <h2 className="title">{t.years.title}</h2>
            <p className="mt-2 mb-5 text-muted">{t.years.text}</p>
            <ol className="card grid gap-x-16 sm:grid-cols-2 lg:grid-cols-3">
              {years.map(({ fighter, elo, date }) => (
                <li key={date} className="-mb-px border-b border-line">
                  <Link
                    href={paths.fighter(fighter.slug)}
                    className="group flex min-h-13 items-center gap-x-4 px-4 py-2.5 -outline-offset-2 hover:bg-fill"
                  >
                    <span className="w-11 text-muted tabular-nums">{date.slice(0, 4)}</span>
                    <FighterThumb fighter={fighter} />
                    <span className="min-w-0 flex-1 font-semibold group-hover:underline">
                      {fighter.name}
                    </span>
                    <span className="num">{elo}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}
    </div>
  );
}
