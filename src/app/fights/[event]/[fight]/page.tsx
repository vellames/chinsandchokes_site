import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EloChange } from "@/components/atoms/elo-change";
import { FighterPhoto } from "@/components/atoms/fighter-photo";
import { EloReasonText } from "@/components/molecules/elo-reason";
import { PhotoCredits } from "@/components/molecules/photo-credits";
import { SectionHeading } from "@/components/molecules/section-heading";
import { ArticleGrid } from "@/components/organisms/article-grid";
import { FightList } from "@/components/organisms/fight-list";
import { RoundExplorer } from "@/components/organisms/round-explorer";
import { RoundPanel } from "@/components/organisms/round-panel";
import { Scorecards } from "@/components/organisms/scorecards";
import { ShareBar } from "@/components/organisms/share-bar";
import { eloReason, type Fight, getFight, getFightsHub, rating, scoring, story } from "@/modules/fights";
import { getArticlesMentioning } from "@/modules/news";
import { formatDay } from "@/lib/dates";
import { paths, siteUrl } from "@/lib/site";

type Props = PageProps<"/fights/[event]/[fight]">;

const OTHER_FIGHTS = 5;

export async function generateStaticParams() {
  // Prerender the latest card; every other fight renders on its first visit and is then cached.
  const { latest } = await getFightsHub();
  return latest ? latest.fights.map((f) => ({ event: f.event.slug, fight: f.slug })) : [{ event: "none", fight: "none" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { event, fight: slug } = await params;
  const result = await getFight(event, slug);
  if (!result) return {};
  const { fight } = result;
  const title = `${story.matchup(fight)} scorecard, round by round`;
  const description = `${story.headline(fight)}. ${story.dek(fight)} ${fight.event.name}, ${formatDay(fight.event.date)}.`;
  return {
    title,
    description,
    alternates: { canonical: paths.fight(event, slug) },
    openGraph: { type: "article", title, description, images: [{ url: "/brand/og-default.jpg", width: 1200, height: 630 }] },
  };
}

async function FightView({ params }: Pick<Props, "params">) {
  const { event, fight: slug } = await params;
  const result = await getFight(event, slug);
  if (!result) notFound();
  const { fight, more } = result;
  // Full names: a short one like "Yan" also matches inside other words.
  const articles = await getArticlesMentioning([fight.fighters.a.name, fight.fighters.b.name]);
  const fighters = [fight.fighters.a, fight.fighters.b];
  const officialTotals = scoring.wentToCards(fight.method) ? story.officialTotals(fight) : null;
  const lesson = story.lesson(fight);
  const disputed = scoring.disputedRounds(fight);
  const initialRound = scoring.decidingRound(fight) ?? disputed.at(-1) ?? fight.endRound;
  const url = new URL(paths.fight(event, slug), siteUrl()).toString();

  return (
    <article>
      <header className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <p className="text-[0.95rem] text-muted">
            <Link href={paths.fightEvent(fight.event.slug)} className="text-lime hover:text-bone">
              {fight.event.name}
            </Link>{" "}
            · {fight.weightClass}
            {fight.isTitle && " title fight"} · {formatDay(fight.event.date)}
          </p>
          <div className="mt-4 grid gap-x-14 gap-y-9 lg:grid-cols-[1.5fr_1fr]">
            <div className="flex flex-col justify-between gap-9">
              <div>
                <h1 className="headline text-5xl sm:text-7xl xl:text-[5.5rem]">{story.headline(fight)}</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{story.dek(fight)}</p>
              </div>
              <Results fight={fight} officialTotals={officialTotals} />
            </div>
            <div className="grid grid-cols-2 gap-2 self-start">
              {fighters.map((fighter) => (
                <figure key={fighter.slug}>
                  <FighterPhoto fighter={fighter} sizes="(min-width: 1024px) 240px, 50vw" />
                  <figcaption className="mt-1 font-semibold">
                    <Link href={paths.fighter(fighter.slug)} className="inline-block py-1 underline decoration-line underline-offset-4 hover:text-lime">
                      {fighter.name}
                    </Link>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </header>

      {(fight.ai || fight.scorecards.length > 0) && (
        <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
          <h2 className="headline text-4xl sm:text-5xl">
            {scoring.wentToCards(fight.method) ? "The scorecards" : "The scorecards when it ended"}
          </h2>
          <p className="mt-2.5 mb-5 max-w-2xl text-muted">{cardsNote(fight, disputed)}</p>
          <Scorecards fight={fight} />
        </section>
      )}

      {fight.rounds.length > 0 && (
      <section className="mt-14 bg-graphite-2">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <h2 className="headline mb-6 text-4xl sm:text-5xl">Round by round</h2>
          <RoundExplorer
            initial={initialRound}
            rounds={fight.rounds.map((round) => ({ number: round.number, panel: <RoundPanel fight={fight} round={round} /> }))}
          />
        </div>
      </section>
      )}

      <section className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-4 pt-14 sm:px-6 lg:grid-cols-2">
        {fight.rounds.length > 0 && (
        <div>
          <h2 className="headline text-4xl sm:text-5xl">The whole fight</h2>
          <Totals fight={fight} />
        </div>
        )}
        <div>
          <GroundTime fight={fight} />
          {lesson && (
            <div className="mt-10">
              <h3 className="headline text-3xl">What to watch for next time</h3>
              <p className="mt-3 max-w-xl leading-relaxed">{lesson}</p>
            </div>
          )}
          <div className="mt-10">
            <ShareBar url={url} title={story.headline(fight)} />
          </div>
        </div>
      </section>

      <EloSection fight={fight} />

      {articles.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
          <SectionHeading>Stories with both fighters</SectionHeading>
          <ArticleGrid articles={articles} />
        </section>
      )}

      {more.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
          <h2 className="headline mb-6 text-4xl sm:text-5xl">More from {fight.event.name}</h2>
          <FightList fights={more.slice(0, OTHER_FIGHTS)} />
          <Link href={paths.fightEvent(fight.event.slug)} className="mt-5 inline-block py-2 font-semibold text-lime hover:text-bone">
            See the full card
          </Link>
        </section>
      )}

      <footer className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="grid gap-x-12 gap-y-3 border-t border-line pt-6 md:grid-cols-[200px_1fr]">
          <h2 className="font-semibold">How our AI judge works</h2>
          <div className="max-w-3xl space-y-3 text-[0.95rem] leading-relaxed text-muted">
            <p>
              It scores each round from its stats: strikes, knockdowns, takedowns, submission attempts and control time. It doesn&apos;t
              watch the fight, so it can&apos;t see damage. When the referee takes a point away, we take it off its score too. It learned from
              UFC rounds through June 2026. In a test on UFC decisions from July to December 2026, it agreed with each official judge on
              83.1% of round winners. This is not an official scorecard. It skips fights before
              November 2000, the UFC&apos;s first event under the Unified Rules, the ones judges still follow.
            </p>
            <p>
              Trained on{" "}
              <a href="https://github.com/nlbair/ufc-data" className="underline underline-offset-2 hover:text-lime">
                nlbair/ufc-data
              </a>{" "}
              by N. Bair (
              <a href="https://creativecommons.org/licenses/by/4.0/" className="underline underline-offset-2 hover:text-lime">
                CC BY 4.0
              </a>
              ). Fight data: UFCalendar.
            </p>
            <PhotoCredits fighters={fighters} />
          </div>
        </div>
      </footer>
    </article>
  );
}

function cardsNote(fight: Fight, disputed: readonly number[]): string {
  const notes: string[] = [];
  if (!fight.ai) notes.push("Our AI judge didn't score this fight. It needs complete stats and five-minute rounds under today's rules.");
  if (fight.scorecards.length === 0) {
    notes.push(
      scoring.wentToCards(fight.method)
        ? "We couldn't confirm the official round scores, so only our card is here."
        : "There is no public official card for this fight, so only ours is here.",
    );
  } else if (disputed.length > 0) {
    notes.push(`The lime frame marks where the judges disagreed: ${disputed.length === 1 ? "round" : "rounds"} ${story.list(disputed.map(String))}.`);
  } else {
    notes.push("The judges agreed on who won every round.");
  }
  const names = story.names(fight.fighters);
  for (const d of fight.deductions) {
    notes.push(`The referee took ${d.points === 1 ? "a point" : `${d.points} points`} from ${names[d.corner]} in round ${d.round}${fight.rounds[d.round - 1]?.ai ? ", and every card here includes it" : ""}.`);
  }
  return notes.join(" ");
}

function Results({ fight, officialTotals }: { fight: Fight; officialTotals: string | null }) {
  const ai = story.aiLine(fight);
  const names = story.names(fight.fighters);
  const winner = fight.winner ? `${names[fight.winner]} wins` : story.resultLine(fight);
  const how = story.resultLine(fight).split(", ")[1];
  const closest = Math.min(...fight.rounds.flatMap((r) => (r.ai ? [r.ai.confidence] : [])));
  return (
    <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      <div className="border-t border-line pt-4">
        <p className="text-[0.95rem] text-muted">Official result</p>
        <p className="headline mt-1.5 text-4xl sm:text-5xl">{winner}</p>
        {how && (
          <p className="mt-2">
            {how.charAt(0).toUpperCase() + how.slice(1)}
            {officialTotals && `: ${officialTotals}`}
          </p>
        )}
      </div>
      {ai && (
        <div className="border-t border-lime pt-4">
          <p className="text-[0.95rem] text-lime">Our AI judge{scoring.wentToCards(fight.method) ? "" : " when it ended"}</p>
          <p className="headline mt-1.5 text-4xl sm:text-5xl">{ai}</p>
          <p className="mt-2">Closest round: {closest < 0.6 && "only "}{Math.round(closest * 100)}% sure</p>
        </div>
      )}
    </div>
  );
}

/** What the fight did to both numbers, and why. Lists link here with #elo. */
function EloSection({ fight }: { fight: Fight }) {
  const names = story.names(fight.fighters);
  const first = fight.winner ?? "a";
  const sides = ([first, scoring.other(first)] as const).flatMap((corner) => {
    const side = fight.elo?.sides[corner];
    return side ? [{ corner, side, reason: eloReason(fight, corner) }] : [];
  });
  if (sides.length === 0) return null;
  return (
    <section id="elo" className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-16 sm:px-6">
      <h2 className="headline text-4xl sm:text-5xl">What it did to our Elo</h2>
      <p className="mt-2.5 mb-7 max-w-2xl text-muted">
        A surprising result moves the number more, and so does a clear win.{" "}
        <Link href={`${paths.rankings()}#how`} className="text-lime underline underline-offset-2">
          How it works
        </Link>
      </p>
      <div className="grid gap-x-14 gap-y-10 md:grid-cols-2">
        {sides.map(({ corner, side, reason }) => (
          <div key={corner} className={`border-t-4 pt-4 ${fight.winner === corner ? "border-lime" : "border-muted/50"}`}>
            <h3 className="headline text-3xl">
              <Link href={paths.fighter(fight.fighters[corner].slug)} className="hover:text-lime">
                {fight.fighters[corner].name}
              </Link>
            </h3>
            <p className="mt-2 mb-5 flex items-baseline gap-3">
              <EloChange change={rating.difference(side)} className="text-4xl" />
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
    </section>
  );
}

function Totals({ fight }: { fight: Fight }) {
  const names = story.names(fight.fighters);
  const [a, b] = [story.totals(fight, "a"), story.totals(fight, "b")];
  const rows: [string, string | number, string | number][] = [
    ["Significant strikes", a.significantLanded, b.significantLanded],
    ["Head strikes", a.headLanded, b.headLanded],
    ["Body strikes", a.bodyLanded, b.bodyLanded],
    ["Leg strikes", a.legLanded, b.legLanded],
    ["Knockdowns", a.knockdowns, b.knockdowns],
    ["Takedowns", `${a.takedownsLanded} of ${a.takedownsAttempted}`, `${b.takedownsLanded} of ${b.takedownsAttempted}`],
    ["Submission attempts", a.submissionAttempts, b.submissionAttempts],
    ...(a.controlSeconds !== null && b.controlSeconds !== null
      ? [["Control time", story.clock(a.controlSeconds), story.clock(b.controlSeconds)] as [string, string, string]]
      : []),
  ];
  return (
    <table className="mt-4 w-full">
      <thead>
        <tr>
          <th className="w-[44%]">
            <span className="sr-only">Stat</span>
          </th>
          <th scope="col" className="py-2 text-right">
            {names.a}
          </th>
          <th scope="col" className="py-2 text-right">
            {names.b}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, x, y]) => (
          <tr key={label} className="border-t border-line">
            <th scope="row" className="py-2.5 text-left font-normal text-muted">
              {label}
            </th>
            <td className="py-2.5 text-right font-semibold">{x}</td>
            <td className="py-2.5 text-right font-semibold">{y}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function GroundTime({ fight }: { fight: Fight }) {
  const rounds = fight.rounds.flatMap((r) => (r.groundSeconds === null || r.seconds === null ? [] : [{ ...r, ground: r.groundSeconds, seconds: r.seconds }]));
  if (rounds.length === 0) return null;
  return (
    <>
      <h2 className="headline text-4xl sm:text-5xl">Time on the ground</h2>
      <ul className="mt-6">
        {rounds.map((r) => (
          <li key={r.number} className="grid min-h-9 grid-cols-[2rem_1fr_7rem] items-center gap-3">
            <b>R{r.number}</b>
            <span aria-hidden className="flex h-4.5 bg-graphite">
              <span className="bg-bone" style={{ width: `${(100 * r.ground) / Math.max(r.seconds, 1)}%` }} />
            </span>
            <span className="text-sm text-muted">
              {story.clock(r.ground)} of {story.clock(r.seconds)}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function FightSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 pt-12 sm:px-6" aria-busy="true" aria-label="Loading">
      <div className="h-4 w-64 bg-graphite-2" />
      <div className="mt-5 h-40 w-2/3 bg-graphite" />
      <div className="mt-16 h-96 bg-graphite-2" />
    </div>
  );
}

export default function FightPage({ params }: Props) {
  return (
    <Suspense fallback={<FightSkeleton />}>
      <FightView params={params} />
    </Suspense>
  );
}
