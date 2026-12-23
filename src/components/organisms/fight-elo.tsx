import Link from "next/link";
import { eloReason, type Fight, matchups, rating, scoring, story } from "@/modules/fights";
import { paths } from "@/lib/site";
import { EloChange } from "../atoms/elo-change";
import { FighterThumb } from "../atoms/fighter-thumb";
import { EloReasonText } from "../molecules/elo-reason";

/** What the fight did to both numbers, and why. Lists link here with #elo. */
export function FightElo({ fight }: { fight: Fight }) {
  const names = story.names(fight.fighters);
  const first = fight.winner ?? "a";
  const sides = ([first, scoring.other(first)] as const).flatMap((corner) => {
    const side = fight.elo?.sides[corner];
    return side ? [{ corner, side, reason: eloReason(fight, corner) }] : [];
  });
  if (sides.length === 0) return null;
  return (
    <section id="elo" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-16 sm:px-6">
      <h2 className="title">What it did to our Elo</h2>
      <p className="mt-1 mb-5 max-w-2xl text-muted">
        A surprising result moves the number more, and so does a clear win.{" "}
        <Link href={`${paths.rankings()}#how`} className="link">
          How it works
        </Link>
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
              <span className="text-muted tabular-nums">
                {side.before} to {side.after}
              </span>
            </p>
            {reason ? (
              <EloReasonText reason={reason} name={names[corner]} />
            ) : (
              <p className="leading-relaxed text-muted">There was more than one fight that night, so this is the change for the whole night.</p>
            )}
          </div>
        ))}
      </div>
      <p className="mt-8">
        <Link href={paths.matchup(matchups.pairSlug(fight.fighters.a.slug, fight.fighters.b.slug))} className="inline-flex min-h-11 items-center link">
          If they fought again: compare them today
        </Link>
      </p>
    </section>
  );
}
