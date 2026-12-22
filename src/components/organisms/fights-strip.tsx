import Link from "next/link";
import { type FightsTeaser, story } from "@/modules/fights";
import { paths } from "@/lib/site";
import { FightList } from "./fight-list";
import { Scorecards } from "./scorecards";

/** Home page strip under the lead story: one fight with its cards, plus the latest card. */
export function FightsStrip({ teaser: { feature, more } }: { teaser: FightsTeaser }) {
  const latest = more[0]?.event;
  return (
    <section className="border-b border-line bg-graphite-2">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="headline text-4xl text-bone sm:text-5xl">Fights, round by round</h2>
          <Link href={paths.fights()} className="py-2 font-semibold text-lime hover:text-bone">
            All 2026 fights
          </Link>
        </div>
        <div className="grid gap-x-14 gap-y-12 lg:grid-cols-2">
          <div>
            <p className="text-[0.95rem] text-muted">{feature.event.name}</p>
            <h3 className="headline mt-2 text-4xl">
              <Link href={paths.fight(feature.event.slug, feature.slug)} className="hover:text-lime">
                {story.headline(feature)}
              </Link>
            </h3>
            <p className="mt-3 mb-5 text-muted">
              Official: <b className="text-bone">{story.resultLine(feature)}</b>. Our AI judge:{" "}
              <b className="text-lime">{story.aiLine(feature)}</b>.
            </p>
            <Scorecards fight={feature} />
          </div>
          {latest && (
            <div>
              <p className="mb-3 text-[0.95rem] text-muted">{latest.name}</p>
              <FightList fights={more} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
