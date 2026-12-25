import { Link } from '@/components/atoms/link/link';
import { eloReason, type Fight, rating, scoring, story } from '@/modules/fights';
import { paths } from '@/lib/site';
import { rich } from '@/i18n/rich';
import { useLocale, useT } from '@/i18n/server';
import { EloChange } from '@/components/atoms/elo-change/elo-change';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { EloReasonText } from '@/components/molecules/elo-reason/elo-reason';

/** What the fight did to both numbers, and why. Lists link here with #elo. */
export function FightElo({ fight }: { fight: Fight }) {
  const t = useT().fightParts.fightElo;
  const locale = useLocale();
  const names = story.names(fight.fighters);
  const first = fight.winner ?? 'a';
  const sides = ([first, scoring.other(first)] as const).flatMap((corner) => {
    const side = fight.elo?.sides[corner];
    return side ? [{ corner, side, reason: eloReason(fight, corner, locale) }] : [];
  });
  if (sides.length === 0) return null;
  return (
    <section id="elo" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-16 sm:px-6">
      <h2 className="title">{t.title}</h2>
      <p className="mt-1 mb-5 max-w-2xl text-muted">
        {rich(t.intro, {
          link: (words) => (
            <Link href={paths.elo()} className="link">
              {words}
            </Link>
          ),
        })}
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {sides.map(({ corner, side, reason }) => (
          <div key={corner} className="card p-5">
            <h3 className="subtitle flex items-center gap-3">
              <FighterThumb fighter={fight.fighters[corner]} />
              <Link href={paths.fighter(fight.fighters[corner].slug)} className="hover:underline">
                {fight.fighters[corner].name}
              </Link>
            </h3>
            <p className="mt-2 mb-5 flex items-baseline gap-3">
              <EloChange change={rating.difference(side)} className="text-3xl" />
              <span className="text-muted tabular-nums">{t.fromTo(side.before, side.after)}</span>
            </p>
            {reason ? (
              <EloReasonText reason={reason} name={names[corner]} />
            ) : (
              <p className="leading-relaxed text-muted">{t.wholeNight}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
