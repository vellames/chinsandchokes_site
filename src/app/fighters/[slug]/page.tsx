import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type ReactNode, Suspense } from "react";
import { ChampionBadge } from "@/components/atoms/champion-badge";
import { EloChange } from "@/components/atoms/elo-change";
import { FighterPhoto } from "@/components/atoms/fighter-photo";
import { PhotoCredits } from "@/components/molecules/photo-credits";
import { SectionHeading } from "@/components/molecules/section-heading";
import { ArticleGrid } from "@/components/organisms/article-grid";
import { CareerList } from "@/components/organisms/career-list";
import { EloChart } from "@/components/organisms/elo-chart";
import { ListingSkeleton } from "@/components/templates/listing-skeleton";
import { type AnalysedFight, career, type FighterProfile, getFighter, getFightsHub, headlines, rating as elo } from "@/modules/fights";
import { getArticlesMentioning } from "@/modules/news";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";

type Props = PageProps<"/fighters/[slug]">;

const RECENT_FIGHTS = 10;

export async function generateStaticParams() {
  // Prerender the fighters of the latest card; every other page renders on its first visit and is then cached.
  const { latest } = await getFightsHub();
  return latest ? latest.fights.flatMap((f) => [{ slug: f.fighters.a.slug }, { slug: f.fighters.b.slug }]) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const fighter = await getFighter((await params).slug);
  if (!fighter) return {};
  const record = career.proRecord(fighter);
  const fights = fighter.fights.length;
  return {
    title: `${fighter.name}: record, stats and every fight`,
    description: `${fighter.name}${record ? ` is ${career.recordLine(record)} as a professional` : ""}. ${fights} ${fights === 1 ? "fight" : "fights"} round by round, with the official scorecards and our AI judge.`,
    alternates: { canonical: paths.fighter(fighter.slug) },
  };
}

async function FighterView({ params }: Pick<Props, "params">) {
  const fighter = await getFighter((await params).slug);
  if (!fighter) notFound();
  const articles = await getArticlesMentioning([fighter.name]);
  const entries = career.timeline(fighter);
  // A few more than the limit isn't worth a click.
  const shown = entries.length > RECENT_FIGHTS + 3 ? RECENT_FIGHTS : entries.length;
  const elsewhere = entries.some((entry) => entry.kind === "bout");
  return (
    <article>
      <Header fighter={fighter} />
      <Career fighter={fighter} />
      {entries.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
          <h2 className="headline text-4xl sm:text-5xl">{fighter.rating ? "What each fight was worth" : "Fight by fight"}</h2>
          <p className="mt-2.5 mb-6 max-w-2xl text-muted">
            {fighter.rating && "Points won or lost in our Elo. Open “Why” to see where they came from. "}
            {elsewhere && "Fights in other promotions are here too, but only the UFC, the Contender Series and Road to UFC move our Elo."}
          </p>
          <CareerList entries={entries.slice(0, shown)} />
          {entries.length > shown && (
            <details className="group">
              <summary className="mt-4 flex min-h-12 w-fit cursor-pointer list-none items-center border border-lime px-5 font-semibold text-lime hover:bg-lime hover:text-charcoal group-open:hidden [&::-webkit-details-marker]:hidden">
                Show {entries.length - shown} older fights
              </summary>
              <CareerList entries={entries.slice(shown)} />
            </details>
          )}
          {fighter.rating && (
            <p className="mt-4 max-w-3xl text-sm text-muted">
              Elo shows the number before and after the fight, using only what had happened by that night. Results on the same night count too,
              so once in a while a win costs a few points. Between fights it moves when past opponents win or lose. No contests and
              disqualifications don&apos;t count. Old tournaments had several fights a night: the change for the whole night is on the last one.
            </p>
          )}
        </section>
      )}
      {fighter.fights.length > 0 && <Numbers fights={fighter.fights} />}
      {articles.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
          <SectionHeading>Stories about {fighter.name}</SectionHeading>
          <ArticleGrid articles={articles} />
        </section>
      )}
      <footer className="mx-auto max-w-7xl px-4 pt-14 text-[0.95rem] leading-relaxed text-muted sm:px-6">
        <div className="space-y-3 border-t border-line pt-6">
          <p className="max-w-3xl">
            Our AI judge scores rounds from their stats and doesn&apos;t watch the fight. Its card is not an official scorecard. Fight data:
            UFCalendar.
          </p>
          <PhotoCredits fighters={[fighter]} />
        </div>
      </footer>
    </article>
  );
}

/** Name and number side by side, then the facts a fan looks for first. */
function Header({ fighter }: { fighter: FighterProfile }) {
  const { rating, official } = fighter;
  const division = rating?.division ?? career.divisionOf(fighter.fights);
  const summary = rating && career.eloSummary(rating, career.eloPoints(fighter.fights));
  const record = career.proRecord(fighter);
  const inside = career.recordsByPromotion(fighter.fights);
  const women = division !== null && elo.isWomens(division);
  const pound = rating?.poundForPoundRank ?? null;
  const place = elo.officialLine(official, division);
  const facts: { value: ReactNode; label: string; href?: string }[] = [
    ...(rating?.divisionRank && division ? [{ value: `No. ${rating.divisionRank}`, label: `at ${division}, our ranking`, href: paths.ranking(elo.divisionSlug(division)) }] : []),
    ...(rating?.active && rating.divisionRank ? [{ value: place?.replace(/^UFC /, "").replace(/ at .*/, "") ?? "Not ranked", label: officialNote(official, division) }] : []),
    ...(pound !== null && pound <= elo.POUND_FOR_POUND_SIZE
      ? [{ value: `No. ${pound}`, label: `${women ? "women's" : "men's"} pound for pound, our ranking`, href: paths.ranking(women ? "womens-pound-for-pound" : "pound-for-pound") }]
      : []),
    ...(summary ? [{ value: summary.peak, label: `highest Elo, ${summary.peakDate ? formatDay(summary.peakDate) : "right now"}` }] : []),
    ...(record ? [{ value: career.recordLine(record), label: `professional record, wins first${record.draws > 0 ? " and draws last" : ""}` }] : []),
    ...inside.map(({ promotion, record: here }) => ({ value: career.recordLine(here), label: `in the ${promotion.shortName}` })),
  ];
  const body = [
    ["Height", fighter.heightInches && career.feet(fighter.heightInches)],
    ["Reach", fighter.reachInches && `${fighter.reachInches}″`],
    ["Stance", fighter.stance],
    ["Born", fighter.birthDate && formatDay(fighter.birthDate)],
    ["Team", fighter.team],
  ] as const;
  return (
    <header className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-7">
        <div className="flex min-w-0 flex-[1_1_20rem] items-end gap-7">
          {fighter.photo && (
            <div className="hidden w-44 shrink-0 sm:block">
              <FighterPhoto fighter={fighter} sizes="176px" />
            </div>
          )}
          <div className="min-w-0">
            <p className="text-[0.95rem] text-muted">{[division, fighter.country, fighter.nickname && `“${fighter.nickname}”`].filter(Boolean).join(", ")}</p>
            <h1 className="headline mt-2 text-6xl leading-[0.88] sm:text-8xl xl:text-9xl">
              {fighter.name} {elo.isChampion(official) && <ChampionBadge className="ml-1 -translate-y-[0.12em] !text-[0.3em]" />}
            </h1>
          </div>
        </div>
        {summary && (
          <div>
            <p className="headline text-8xl leading-[0.8] text-lime sm:text-9xl">{summary.elo}</p>
            <p className="mt-3 max-w-[18rem] text-muted">{eloNote(rating, summary)}</p>
          </div>
        )}
      </div>
      <dl className="mt-9 grid grid-cols-2 gap-x-7 gap-y-5 sm:grid-cols-3 lg:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
        {facts.map(({ value, label, href }) => (
          <div key={label} className="flex flex-col-reverse justify-end border-t border-line pt-3">
            <dt className="mt-1 text-[0.95rem] text-muted">{label}</dt>
            <dd className="headline text-3xl sm:text-4xl">
              {href ? (
                <Link href={href} className="underline decoration-line decoration-2 underline-offset-4 hover:text-lime">
                  {value}
                </Link>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
      <dl className="mt-7 flex flex-wrap gap-x-9 gap-y-2 text-[0.95rem]">
        {body.map(
          ([label, value]) =>
            value && (
              <div key={label} className="flex gap-2">
                <dt className="text-muted">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ),
        )}
      </dl>
    </header>
  );
}

function officialNote(official: FighterProfile["official"], division: string | null): string {
  const place = elo.officialLine(official, division);
  const elsewhere = place?.match(/ at (.*)$/)?.[1];
  const others = official.filter((o) => o.division !== division && o.division !== elsewhere);
  const more = others.map((o) => `${o.rank === 0 ? "champion" : `No. ${o.rank}`} at ${o.division}`);
  if (!place) return "in the UFC's own top 15";
  return [`${elsewhere ? `at ${elsewhere}, ` : ""}in the UFC's own ranking`, ...more].join(", ");
}

function eloNote(rating: NonNullable<FighterProfile["rating"]>, { elo, lastDate, afterLast }: career.EloSummary): string {
  if (rating.active) {
    return [
      `Our Elo, fights through ${formatDay(rating.asOf)}.`,
      afterLast !== elo && `It was ${afterLast} right after the last fight.`,
      rating.divisionRank === null && "Not ranked yet: that takes three UFC fights.",
    ]
      .filter(Boolean)
      .join(" ");
  }
  return rating.retired ? `Final Elo before retiring, after the fight on ${formatDay(lastDate)}` : `Our Elo after the last UFC fight, on ${formatDay(lastDate)}`;
}

const RESULT = { win: "Win", loss: "Loss", draw: "Draw", no_contest: "No contest" } as const;

function Career({ fighter }: { fighter: FighterProfile }) {
  const points = career.eloPoints(fighter.fights);
  const summary = fighter.rating && career.eloSummary(fighter.rating, points);
  if (!summary || points.length < 2) return null;
  const best = points.reduce((x, y) => (y.change > x.change ? y : x));
  const worst = points.reduce((x, y) => (y.change < x.change ? y : x));
  return (
    <section className="border-y border-line bg-graphite-2">
      <div className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14">
        <h2 className="headline mb-7 max-w-[40ch] text-4xl text-balance sm:text-5xl lg:text-6xl">{headlines.careerHeadline(summary, fighter.rating?.active ?? false, formatDay)}</h2>
        <EloChart
          name={fighter.name}
          points={points.map((p) => ({
            date: p.date,
            day: formatDay(p.date),
            elo: p.elo,
            change: elo.signed(p.change),
            result: RESULT[p.result],
            won: p.result === "win",
            opponent: p.opponent,
          }))}
        />
        <dl className="mt-7 grid gap-x-12 gap-y-4 sm:grid-cols-2">
          {best.change > 0 && <Extreme label="Most points won" point={best} />}
          {worst.change < 0 && <Extreme label="Most points lost" point={worst} />}
        </dl>
      </div>
    </section>
  );
}

function Extreme({ label, point }: { label: string; point: ReturnType<typeof career.eloPoints>[number] }) {
  return (
    <div className="border-t border-line pt-3">
      <dt className="text-[0.95rem] text-muted">{label}</dt>
      <dd className="mt-1 flex flex-wrap items-baseline gap-x-3">
        <EloChange change={point.change} className="text-2xl" />
        <span>
          vs. {point.opponent}, {formatDay(point.date)}
        </span>
      </dd>
    </div>
  );
}

const percent = (share: number) => `${Math.round(100 * share)}%`;

function Numbers({ fights }: { fights: readonly AnalysedFight[] }) {
  const average = career.averages(fights);
  const { decisions, sameWinner } = career.agreementOf(fights);
  const wins = career.waysTo("win", fights);
  const losses = career.waysTo("loss", fights);
  const ways = [
    ["KO/TKO", wins.ko_tko, losses.ko_tko],
    ["Submission", wins.submission, losses.submission],
    ["Decision", wins.decision, losses.decision],
    ...(wins.dq + losses.dq > 0 ? [["Disqualification", wins.dq, losses.dq] as const] : []),
  ] as const;
  const stats = average && [
    { value: average.landed.toFixed(1), label: "significant strikes landed per minute", note: average.accuracy !== null && `${percent(average.accuracy)} of the ones thrown` },
    { value: average.absorbed.toFixed(1), label: "significant strikes taken per minute", note: null },
    { value: average.takedowns.toFixed(1), label: "takedowns per 15 minutes", note: average.takedownAccuracy !== null && `${percent(average.takedownAccuracy)} of the ones tried` },
    ...(average.control !== null ? [{ value: percent(average.control), label: "of the time in control of the opponent", note: null }] : []),
  ];
  return (
    <section className="mt-16 border-y border-line bg-graphite-2">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        {stats && (
          <div>
            <h2 className="headline text-4xl sm:text-5xl">In an average fight</h2>
            <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-7">
              {stats.map(({ value, label, note }) => (
                <div key={label} className="flex flex-col-reverse justify-end border-t border-line pt-3">
                  <dt className="mt-1">
                    {label}
                    {note && <span className="block text-sm text-muted">{note}</span>}
                  </dt>
                  <dd className="headline text-4xl text-bone sm:text-5xl">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-xl text-sm text-muted">
              From {Math.round(average.minutes)} minutes of fights on this site. A significant strike is any strike from a distance, plus the
              hard ones up close and on the ground.
            </p>
          </div>
        )}
        <div>
          <h2 className="headline text-4xl sm:text-5xl">How the fights ended</h2>
          <table className="mt-4 w-full">
            <thead>
              <tr>
                <th>
                  <span className="sr-only">Method</span>
                </th>
                <th scope="col" className="py-2 text-right">
                  Won
                </th>
                <th scope="col" className="py-2 text-right">
                  Lost
                </th>
              </tr>
            </thead>
            <tbody>
              {ways.map(([label, won, lost]) => (
                <tr key={label} className="border-t border-line">
                  <th scope="row" className="py-2.5 text-left font-normal text-muted">
                    {label}
                  </th>
                  <td className="py-2.5 text-right font-semibold">{won}</td>
                  <td className="py-2.5 text-right font-semibold">{lost}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm text-muted">Only the fights on this site.</p>
          {decisions > 0 && (
            <p className="mt-6 border-t border-lime pt-4">
              Our AI judge picked the same winner as the official judges in{" "}
              <b className="text-lime">
                {sameWinner} of {decisions}
              </b>{" "}
              {decisions === 1 ? "decision" : "decisions"}.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default function FighterPage({ params }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <FighterView params={params} />
    </Suspense>
  );
}
