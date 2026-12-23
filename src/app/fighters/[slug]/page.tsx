import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/atoms/json-ld";
import { PhotoCredits } from "@/components/molecules/photo-credits";
import { SectionHeading } from "@/components/molecules/section-heading";
import { ArticleGrid } from "@/components/organisms/article-grid";
import { CareerList } from "@/components/organisms/career-list";
import { FighterCareer } from "@/components/organisms/fighter-career";
import { FighterHeader } from "@/components/organisms/fighter-header";
import { FighterNumbers } from "@/components/organisms/fighter-numbers";
import { ListingSkeleton } from "@/components/templates/listing-skeleton";
import { career, type FighterProfile, getFighter, getFightsHub } from "@/modules/fights";
import { getArticlesMentioning } from "@/modules/news";
import { paths, siteUrl } from "@/lib/site";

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
      <JsonLd data={personData(fighter)} />
      <FighterHeader fighter={fighter} />
      <FighterCareer fighter={fighter} />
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
      {fighter.fights.length > 0 && <FighterNumbers fights={fighter.fights} />}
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

function personData(fighter: FighterProfile) {
  const { name, nickname, birthDate, country, heightInches, slug } = fighter;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name,
      alternateName: nickname ?? undefined,
      birthDate: birthDate ?? undefined,
      nationality: country ?? undefined,
      height: heightInches ? `${heightInches} in` : undefined,
      jobTitle: "Mixed martial artist",
      url: new URL(paths.fighter(slug), siteUrl()).toString(),
    },
  };
}

export default function FighterPage({ params }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <FighterView params={params} />
    </Suspense>
  );
}
