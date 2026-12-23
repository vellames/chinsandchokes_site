import type { Metadata } from 'next';
import Link from 'next/link';
import { EloExplainer } from '@/components/molecules/elo-explainer/elo-explainer';
import { ChipLinks } from '@/components/molecules/chip-links/chip-links';
import { SectionHeading } from '@/components/molecules/section-heading/section-heading';
import { DivisionPicker } from '@/components/organisms/division-picker/division-picker';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { RankingList } from '@/components/organisms/ranking-list/ranking-list';
import { getRankings, getRankingTrails, type RankingTable, rating } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

export const metadata: Metadata = {
  title: 'UFC rankings by Elo: pound for pound and every division',
  description:
    'Who is really the best? Our own UFC rankings, worked out from every result since 1993: pound for pound and all divisions.',
  alternates: { canonical: paths.rankings() },
};

const POUND_FOR_POUND = 10;
const DIVISION = 5;
const FIRST_DIVISION = 'lightweight';

function Table({
  table,
  top,
  showDivision,
}: {
  table: RankingTable;
  top: number;
  showDivision: boolean;
}) {
  return (
    <section id={table.slug} className="scroll-mt-32">
      <h3 className="subtitle mb-4">{table.name}</h3>
      <RankingList fighters={table.fighters.slice(0, top)} showDivision={showDivision} />
      {table.fighters.length > top && (
        <Link
          href={paths.ranking(table.slug)}
          aria-label={`See all ${table.fighters.length}: ${table.name}`}
          className="mt-2 inline-block py-2.5 link"
        >
          See all {table.fighters.length}
        </Link>
      )}
    </section>
  );
}

/** The widest gap sets the scale of the bars. */
function Leads({ leads }: { leads: readonly rating.DivisionLead[] }) {
  const widest = leads[0]?.lead ?? 0;
  if (widest <= 0) return null;
  return (
    <section className="card p-5">
      <h2 className="subtitle">How safe is each No. 1?</h2>
      <p className="mt-1 mb-4 text-sm text-muted">
        Points between our No. 1 and No. 2. A small gap means one result can change the top.
      </p>
      <ol className="grid gap-4">
        {leads.map(({ table, first, second, lead }) => (
          <li key={table.slug}>
            <Link href={paths.ranking(table.slug)} className="group block -outline-offset-2">
              <span className="flex justify-between gap-2">
                <span className="group-hover:underline">{table.name}</span>
                <span className="font-semibold tabular-nums">{lead}</span>
              </span>
              <span aria-hidden="true" className="my-1 block h-2 rounded-full bg-fill">
                <span
                  className="block h-2 rounded-full bg-lime"
                  style={{ width: `${Math.max(2, Math.round((100 * lead) / widest))}%` }}
                />
              </span>
              <span className="block text-sm text-muted">
                {first.fighter.name} over {second.fighter.name}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default async function RankingsPage() {
  const [rankings, trails] = await Promise.all([getRankings(), getRankingTrails()]);
  if (!rankings) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <EmptyState title="Rankings are on the way">The first lists land here soon.</EmptyState>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-4xl sm:text-6xl">Rankings</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        Nobody votes here. Our numbers come only from results: who beat whom, and how. Fights
        through {formatDay(rankings.asOf)}.{' '}
        <a href="#how" className="link">
          How it works
        </a>
      </p>
      {rankings.officialAsOf && (
        <p className="mt-3 max-w-2xl text-muted">
          Under each name is the place in the UFC&apos;s own ranking of{' '}
          {formatDay(rankings.officialAsOf)}, only as a reference.
        </p>
      )}
      <div className="mt-8">
        <ChipLinks
          label="Rankings"
          links={[...rankings.poundForPound, ...rankings.divisions].map(({ slug, name }) => ({
            href: paths.ranking(slug),
            label: name,
          }))}
        />
      </div>
      <div className="mt-10 grid items-start gap-x-8 gap-y-10 lg:grid-cols-[1.9fr_1fr]">
        <section className="min-w-0">
          <SectionHeading>By division</SectionHeading>
          <DivisionPicker
            initial={FIRST_DIVISION}
            divisions={rankings.divisions.map(({ slug, name, fighters }) => ({
              slug,
              name,
              href: paths.ranking(slug),
              list: <RankingList fighters={fighters.slice(0, DIVISION)} trails={trails} />,
            }))}
          />
        </section>
        <Leads leads={rating.leads(rankings)} />
      </div>
      <section className="mt-12">
        <SectionHeading>Pound for pound</SectionHeading>
        <p className="-mt-3 mb-8 max-w-2xl text-muted">
          The best fighters whatever they weigh. Men and women never meet, so each has a list.
        </p>
        <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
          {rankings.poundForPound.map((table) => (
            <Table key={table.slug} table={table} top={POUND_FOR_POUND} showDivision />
          ))}
        </div>
      </section>
      <ul className="mt-16 grid gap-4 sm:grid-cols-3">
        {[
          {
            href: paths.countries(),
            title: 'By country',
            note: 'Who has the best fighters, today and in history.',
          },
          {
            href: paths.teams(),
            title: 'By team',
            note: 'The best gyms right now, and who trains there.',
          },
          {
            href: paths.eras(),
            title: 'Who ruled each division',
            note: 'Our No. 1 at the end of every year, next to the title fights.',
          },
        ].map(({ href, title, note }) => (
          <li key={href}>
            <Link href={href} className="card group block p-4 hover:border-edge">
              <span className="block font-semibold group-hover:underline">{title}</span>
              <span className="block text-sm text-muted">{note}</span>
            </Link>
          </li>
        ))}
      </ul>
      <section id="how" className="mt-16 scroll-mt-32">
        <SectionHeading>How our Elo works</SectionHeading>
        <EloExplainer asOf={formatDay(rankings.asOf)} />
      </section>
    </div>
  );
}
