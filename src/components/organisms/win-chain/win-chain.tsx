import type { CSSProperties } from 'react';
import { Link } from '@/components/atoms/link/link';
import { FighterPhoto } from '@/components/atoms/fighter-photo/fighter-photo';
import { type FightSummary, scoring, story } from '@/modules/fights';
import { useLocale, useT } from '@/i18n/server';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

/** Few fighters keep the size of five; a long chain goes on in a second line. */
const columnsFor = (count: number) => (count > 7 ? 6 : Math.max(5, count));

/** Each fighter beat the next one: side by side on a wide screen, one under the other on a phone. For a dark band. */
export function WinChain({ fights, label }: { fights: readonly FightSummary[]; label: string }) {
  const [t, locale] = [useT().path, useLocale()];
  const steps = fights.map((fight) => {
    const won = fight.winner ?? 'a';
    return {
      fight,
      winner: fight.fighters[won],
      loser: fight.fighters[scoring.other(won)],
    };
  });
  const last = steps.at(-1);
  if (!last) return null;
  const people = [
    ...steps.map(({ winner, fight }) => ({ fighter: winner, fight })),
    { fighter: last.loser, fight: null },
  ];
  return (
    <ol
      aria-label={label}
      style={{ '--columns': columnsFor(people.length) } as CSSProperties}
      className="mt-9 grid gap-x-4 gap-y-3 md:grid-cols-[repeat(var(--columns),minmax(0,1fr))] md:gap-y-8"
    >
      {people.map(({ fighter, fight }) => (
        <li key={fighter.slug} className="flex gap-4 md:block">
          <div className="w-24 shrink-0 md:w-auto">
            <FighterPhoto fighter={fighter} sizes="(min-width: 768px) 208px, 96px" eager />
          </div>
          <div className="min-w-0 md:pt-3">
            <Link href={paths.fighter(fighter.slug)} className="subtitle block hover:underline">
              {fighter.name}
            </Link>
            {fight && (
              <Link
                href={paths.fight(fight.event.slug, fight.slug)}
                className="group mt-1.5 block text-sm text-muted"
              >
                <span className="kicker block text-lime">
                  {t.beat}
                  <span aria-hidden="true" className="max-md:hidden">
                    {' →'}
                  </span>
                  <span aria-hidden="true" className="md:hidden">
                    {' ↓'}
                  </span>
                </span>
                <span className="mt-1 block group-hover:underline">
                  {story.howItEnded(fight, locale)}
                </span>
                <span className="block">
                  {t.where(fight.event.name, formatDay(fight.event.date, locale))}
                </span>
              </Link>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
