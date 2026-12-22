import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FighterPhoto } from "@/components/atoms/fighter-photo";
import { PhotoCredits } from "@/components/molecules/photo-credits";
import { SectionHeading } from "@/components/molecules/section-heading";
import { ArticleGrid } from "@/components/organisms/article-grid";
import { CareerList } from "@/components/organisms/career-list";
import { ListingSkeleton } from "@/components/templates/listing-skeleton";
import { type AnalysedFight, career, type FighterProfile, getFighter, getFightsHub } from "@/modules/fights";
import { getArticlesMentioning } from "@/modules/news";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";

type Props = PageProps<"/fighters/[slug]">;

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
  const elsewhere = entries.some((entry) => entry.kind === "bout");
  return (
    <article>
      <Header fighter={fighter} />
      {fighter.fights.length > 0 && <Numbers fights={fighter.fights} />}
      {entries.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
          <h2 className="headline text-4xl sm:text-5xl">Fight by fight</h2>
          <p className="mt-2.5 mb-6 max-w-2xl text-muted">
            {elsewhere
              ? "Professional MMA fights we have on record, in every promotion. The ones we break down have a round by round link."
              : "Professional MMA fights we have on record, newest first."}
          </p>
          <CareerList entries={entries} />
        </section>
      )}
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

function Header({ fighter }: { fighter: FighterProfile }) {
  const division = career.divisionOf(fighter.fights);
  const record = career.proRecord(fighter);
  const inside = career.recordsByPromotion(fighter.fights);
  const hasDraws = [record, ...inside.map((p) => p.record)].some((r) => r && r.draws > 0);
  const facts: [string, string | null][] = [
    ["Height", fighter.heightInches && career.feet(fighter.heightInches)],
    ["Reach", fighter.reachInches && `${fighter.reachInches}″`],
    ["Stance", fighter.stance],
    ["Born", fighter.birthDate && formatDay(fighter.birthDate)],
    ["Team", fighter.team],
  ].map(([label, value]) => [String(label), value ? String(value) : null]);
  return (
    <header className="border-b border-line">
      <div className="mx-auto grid max-w-7xl gap-x-14 gap-y-8 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-[1fr_260px]">
        <div>
          <p className="text-[0.95rem] text-muted">
            <Link href={paths.fighters()} className="text-lime hover:text-bone">
              All fighters
            </Link>
            {division && ` · ${division}`}
            {fighter.country && ` · ${fighter.country}`}
          </p>
          <h1 className="headline mt-4 text-5xl sm:text-7xl xl:text-[5.5rem]">{fighter.name}</h1>
          {fighter.nickname && <p className="mt-2 text-xl text-muted">“{fighter.nickname}”</p>}
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-6">
            {record && (
              <div className="border-t border-lime pt-3">
                <dt className="text-[0.95rem] text-lime">Professional record</dt>
                <dd className="headline mt-1 text-4xl sm:text-5xl">{career.recordLine(record)}</dd>
              </div>
            )}
            {inside.map(({ promotion, record: here }) => (
              <div key={promotion.slug} className="border-t border-line pt-3">
                <dt className="text-[0.95rem] text-muted">In the {promotion.shortName}</dt>
                <dd className="headline mt-1 text-4xl sm:text-5xl">{career.recordLine(here)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-muted">Wins first, then losses{hasDraws && ", then draws"}.</p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {facts.map(
              ([label, value]) =>
                value && (
                  <div key={label}>
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ),
            )}
          </dl>
        </div>
        <div className="max-w-[200px] md:max-w-none">
          <FighterPhoto fighter={fighter} sizes="260px" />
        </div>
      </div>
    </header>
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
    <section className="bg-graphite-2">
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
