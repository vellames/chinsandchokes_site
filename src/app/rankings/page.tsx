import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ChipLinks } from '@/components/molecules/chip-links/chip-links';
import { EloExplainer } from '@/components/molecules/elo-explainer/elo-explainer';
import { SectionHeading } from '@/components/molecules/section-heading/section-heading';
import { DivisionTop } from '@/components/organisms/division-top/division-top';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { ListPicker } from '@/components/organisms/list-picker/list-picker';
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

const MORE = [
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
];

function Divisions({
  id,
  title,
  note,
  tables,
}: {
  id: string;
  title: string;
  note?: ReactNode;
  tables: readonly RankingTable[];
}) {
  return (
    <section id={id} className="mt-16 scroll-mt-32">
      <SectionHeading>{title}</SectionHeading>
      {note && <p className="-mt-3 mb-6 max-w-2xl text-sm text-muted">{note}</p>}
      <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
        {tables.map((table) => (
          <DivisionTop key={table.slug} table={table} top={DIVISION} />
        ))}
      </div>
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
  const groups = [
    { id: 'men', title: "Men's divisions", women: false },
    { id: 'women', title: "Women's divisions", women: true },
  ]
    .map((group) => ({
      ...group,
      tables: rankings.divisions.filter((table) => rating.isWomens(table.name) === group.women),
    }))
    .filter((group) => group.tables.length > 0);
  const official = rankings.officialAsOf && (
    <>
      Top {DIVISION} of each. Under each name is the place in the UFC&apos;s own ranking of{' '}
      {formatDay(rankings.officialAsOf)}, only as a reference.
    </>
  );
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div className="min-w-0">
          <h1 className="headline text-5xl sm:text-7xl">Rankings</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Nobody votes here. Our numbers come only from results: who beat whom, and how.
          </p>
        </div>
        <div className="grid justify-items-start gap-1.5">
          <span className="kicker text-muted">Fights through {formatDay(rankings.asOf)}</span>
          <a href="#how" className="py-1 link">
            How our Elo works
          </a>
        </div>
      </div>
      <div className="mt-8">
        <ChipLinks
          label="On this page"
          links={[
            { href: '#pound-for-pound', label: 'Pound for pound' },
            ...groups.map(({ id, title }) => ({ href: `#${id}`, label: title })),
            { href: '#more', label: 'Countries, teams, eras' },
          ]}
        />
      </div>
      <section id="pound-for-pound" className="mt-12 scroll-mt-32">
        <SectionHeading>Pound for pound</SectionHeading>
        <p className="-mt-3 mb-5 max-w-2xl text-muted">
          The best fighters whatever they weigh. Men and women never meet, so each has a list.
        </p>
        <ListPicker
          label="List"
          initial={rankings.poundForPound[0]?.slug ?? ''}
          lists={rankings.poundForPound.map(({ slug, name, fighters }) => ({
            slug,
            name: rating.isWomens(name) ? 'Women' : 'Men',
            href: paths.ranking(slug),
            more: `See all ${fighters.length}: ${name}`,
            list: (
              <RankingList
                fighters={fighters.slice(0, POUND_FOR_POUND)}
                showDivision
                trails={trails}
              />
            ),
          }))}
        />
      </section>
      {groups.map(({ id, title, tables }, i) => (
        <Divisions key={id} id={id} title={title} tables={tables} note={i === 0 && official} />
      ))}
      <ul
        id="more"
        className="mt-16 grid scroll-mt-32 gap-x-8 border-t-[3px] border-ink sm:grid-cols-3"
      >
        {MORE.map(({ href, title, note }) => (
          <li key={href} className="border-b border-line">
            <Link href={href} className="group block py-4 -outline-offset-2 hover:bg-fill">
              <span className="block font-bold group-hover:underline">{title}</span>
              <span className="block text-sm text-muted">{note}</span>
            </Link>
          </li>
        ))}
      </ul>
      <section id="how" className="mt-14 scroll-mt-32 bg-card p-5 sm:p-7">
        <h2 className="title">How our Elo works</h2>
        <p className="mt-2 max-w-2xl text-muted">
          Win and the number goes up. Beat someone strong and it goes up more.
        </p>
        <details className="mt-4">
          <summary className="chip inline-flex cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            Read the full explanation
          </summary>
          <div className="mt-6">
            <EloExplainer asOf={formatDay(rankings.asOf)} />
          </div>
        </details>
      </section>
    </div>
  );
}
