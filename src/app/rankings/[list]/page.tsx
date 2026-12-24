import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ChipLinks } from '@/components/molecules/chip-links/chip-links';
import { RankingList } from '@/components/organisms/ranking-list/ranking-list';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import { getRankings } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

type Props = PageProps<'/rankings/[list]'>;

async function tables() {
  const rankings = await getRankings();
  return (
    rankings && {
      asOf: rankings.asOf,
      officialAsOf: rankings.officialAsOf,
      all: [...rankings.poundForPound, ...rankings.divisions],
    }
  );
}

export async function generateStaticParams() {
  const lists = (await tables())?.all.map(({ slug }) => ({ list: slug })) ?? [];
  return lists.length > 0 ? lists : [{ list: 'none' }];
}

async function load(params: Props['params']) {
  const { list } = await params;
  const rankings = await tables();
  const table = rankings?.all.find((t) => t.slug === list);
  return rankings && table ? { ...rankings, table } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { table } = found;
  const [first, second, third] = table.fighters.map((f) => f.fighter.name);
  return {
    title: `UFC ${table.name} rankings by Elo`,
    description: `Our own ranking, from results only: ${[first, second, third].filter(Boolean).join(', ')} and ${Math.max(0, table.fighters.length - 3)} more.`,
    alternates: { canonical: paths.ranking(table.slug) },
  };
}

async function RankingView({ params }: Pick<Props, 'params'>) {
  const found = await load(params);
  if (!found) notFound();
  const { asOf, officialAsOf, all, table } = found;
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <p className="text-base">
        <Link href={paths.rankings()} className="link">
          All rankings
        </Link>
      </p>
      <h1 className="headline mt-4 text-5xl sm:text-7xl">{table.name}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        {table.fighters.length} fighters, ordered by our Elo. Fights through {formatDay(asOf)}.{' '}
        <Link href={`${paths.rankings()}#how`} className="link">
          How it works
        </Link>
      </p>
      <div className="mt-8 mb-10">
        <ChipLinks
          label="Rankings"
          links={all.map(({ slug, name }) => ({ href: paths.ranking(slug), label: name }))}
          current={paths.ranking(table.slug)}
        />
      </div>
      <RankingList
        fighters={table.fighters}
        showDivision={table.slug.endsWith('pound-for-pound')}
        wide
      />
      {officialAsOf && (
        <p className="mt-4 text-sm text-muted">
          The UFC ranking is the one the UFC published on {formatDay(officialAsOf)}. We show it as a
          reference; it doesn&apos;t change our numbers.
        </p>
      )}
    </div>
  );
}

export default function RankingPage({ params }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <RankingView params={params} />
    </Suspense>
  );
}
