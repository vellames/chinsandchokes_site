import type { Metadata } from 'next';
import Link from 'next/link';
import { FighterThumb, FightThumbs } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { getRecords, rating, scoring, story } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

export const metadata: Metadata = {
  title: 'UFC records by Elo: best numbers and biggest upsets',
  description: 'The highest Elo any UFC fighter ever reached, and the wins our Elo expected least.',
  alternates: { canonical: paths.records() },
};

export default async function RecordsPage() {
  const { peaks, upsets, years } = await getRecords();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-4xl sm:text-6xl">Records by Elo</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        The best numbers any UFC fighter ever reached, and the wins our Elo expected least.{' '}
        <Link href={`${paths.rankings()}#how`} className="link">
          How our Elo works
        </Link>
      </p>
      {peaks.length === 0 ? (
        <p className="mt-10 border-t border-line py-8 text-muted">
          The records show up here after the first ratings update.
        </p>
      ) : (
        <div className="mt-12 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <section>
            <h2 className="title">The biggest upsets</h2>
            <p className="mt-2 mb-5 text-muted">
              The chance is the one our Elo gave the winner right before the fight. Both had fought
              at least three rated nights.
            </p>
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
                          {fight.fighters[winner].name} beat{' '}
                          {fight.fighters[scoring.other(winner)].name}
                        </span>
                        <span className="block text-sm text-muted">
                          {story.howItEnded(fight)}. {fight.event.name},{' '}
                          {formatDay(fight.event.date)}
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block text-lg font-bold tabular-nums">
                          {Math.round(100 * rating.winChance(mine.before, theirs.before))}%
                        </span>
                        <span className="text-sm text-muted">chance</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
          <section>
            <h2 className="title">The highest Elo ever reached</h2>
            <p className="mt-2 mb-5 text-muted">
              Each fighter&apos;s best number right after a fight, using only what had happened by
              that night.
            </p>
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
                        After {eventName}, {formatDay(date)}
                      </span>
                    </span>
                    <span className="text-lg font-bold tabular-nums">{elo}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
          <section className="lg:col-span-2">
            <h2 className="title">The best Elo of each year</h2>
            <p className="mt-2 mb-5 text-muted">
              Among everyone who fought that year, the highest number after the last fight of the
              year.
            </p>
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
                    <span className="text-lg font-bold tabular-nums">{elo}</span>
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
