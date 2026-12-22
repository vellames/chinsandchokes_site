import Link from "next/link";
import { type FightSummary, story } from "@/modules/fights";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";

/** Fights as rows: who fought, how it ended, and our AI judge's card. */
export function FightList({ fights, showEvent = false }: { fights: readonly FightSummary[]; showEvent?: boolean }) {
  return (
    <ul className="border-t border-line">
      {fights.map((fight) => {
        const ai = story.aiLine(fight);
        return (
          <li key={fight.id} className="border-b border-line">
            <Link
              href={paths.fight(fight.event.slug, fight.slug)}
              className="group grid gap-x-7 gap-y-1 py-4 md:grid-cols-[2fr_1.1fr_0.9fr] md:items-center"
            >
              <span className="min-w-0">
                <span className="headline block text-[1.7rem] text-bone group-hover:text-lime">
                  {fight.fighters.a.name} vs. {fight.fighters.b.name}
                </span>
                <span className="mt-1 block text-sm text-muted">
                  {showEvent && `${fight.event.name}, ${formatDay(fight.event.date)} · `}
                  {fight.weightClass}
                  {fight.isTitle && " title"}
                </span>
              </span>
              <span className="text-[0.95rem] text-bone">{story.resultLine(fight)}</span>
              <span className="text-[0.95rem] text-muted">
                {ai ? (
                  <>
                    Our AI judge: <b className={fight.aiDisagrees ? "text-lime" : "text-bone"}>{ai}</b>
                  </>
                ) : (
                  "Ended before a full round"
                )}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
