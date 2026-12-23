import type { Metadata } from "next";
import Link from "next/link";
import { ChampionBadge } from "@/components/atoms/champion-badge";
import { EloExplainer } from "@/components/molecules/elo-explainer";
import { ChipLinks } from "@/components/molecules/chip-links";
import { SectionHeading } from "@/components/molecules/section-heading";
import { EmptyState } from "@/components/organisms/empty-state";
import { RankingList } from "@/components/organisms/ranking-list";
import { getRankings, type RankingTable } from "@/modules/fights";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";

export const metadata: Metadata = {
  title: "UFC rankings by Elo: pound for pound and every division",
  description: "Who is really the best? Our own UFC rankings, worked out from every result since 1993: pound for pound and all divisions.",
  alternates: { canonical: paths.rankings() },
};

const POUND_FOR_POUND = 10;
const DIVISION = 5;

function Table({ table, top, showDivision }: { table: RankingTable; top: number; showDivision: boolean }) {
  return (
    <section id={table.slug} className="scroll-mt-32">
      <h3 className="headline mb-4 text-3xl">{table.name}</h3>
      <RankingList fighters={table.fighters.slice(0, top)} showDivision={showDivision} />
      {table.fighters.length > top && (
        <Link
          href={paths.ranking(table.slug)}
          aria-label={`See all ${table.fighters.length}: ${table.name}`}
          className="mt-2 inline-block py-2.5 font-semibold text-lime underline-offset-4 hover:underline"
        >
          See all {table.fighters.length}
        </Link>
      )}
    </section>
  );
}

export default async function RankingsPage() {
  const rankings = await getRankings();
  if (!rankings) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <EmptyState title="Rankings are on the way">The first lists land here soon.</EmptyState>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-5xl sm:text-7xl xl:text-[5.5rem]">Rankings</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        Nobody votes here. Our numbers come only from results: who beat whom, and how. Fights through {formatDay(rankings.asOf)}.{" "}
        <a href="#how" className="text-lime underline underline-offset-2">
          How it works
        </a>
      </p>
      {rankings.officialAsOf && (
        <p className="mt-3 max-w-2xl text-muted">
          Under each name is the place in the UFC&apos;s own ranking of {formatDay(rankings.officialAsOf)}, only as a reference.{" "}
          <ChampionBadge className="mx-0.5 !size-5 !text-xs" /> marks the UFC champions.
        </p>
      )}
      <div className="mt-8">
        <ChipLinks label="Rankings" links={[...rankings.poundForPound, ...rankings.divisions].map(({ slug, name }) => ({ href: paths.ranking(slug), label: name }))} />
      </div>
      <section className="mt-12">
        <SectionHeading>Pound for pound</SectionHeading>
        <p className="-mt-3 mb-8 max-w-2xl text-muted">The best fighters whatever they weigh. Men and women never meet, so each has a list.</p>
        <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
          {rankings.poundForPound.map((table) => (
            <Table key={table.slug} table={table} top={POUND_FOR_POUND} showDivision />
          ))}
        </div>
      </section>
      <section className="mt-16">
        <SectionHeading>By division</SectionHeading>
        <div className="grid gap-x-14 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
          {rankings.divisions.map((table) => (
            <Table key={table.slug} table={table} top={DIVISION} showDivision={false} />
          ))}
        </div>
      </section>
      <section id="how" className="mt-16 scroll-mt-32">
        <SectionHeading>How our Elo works</SectionHeading>
        <EloExplainer asOf={formatDay(rankings.asOf)} />
      </section>
    </div>
  );
}
