import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { JsonLd } from '@/components/atoms/json-ld/json-ld';
import { Link } from '@/components/atoms/link/link';
import { ChipLinks } from '@/components/molecules/chip-links/chip-links';
import { RankingList } from '@/components/organisms/ranking-list/ranking-list';
import { RankingSkeleton } from '@/components/templates/record-skeleton/record-skeleton';
import { divisionName, getRankings } from '@/modules/fights';
import { getLocale, getT } from '@/i18n/server';
import { rich } from '@/i18n/rich';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { breadcrumbs } from '@/lib/structured-data';

type Props = PageProps<'/[locale]/rankings/[list]'>;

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
  const t = (await getT()).rankings.list;
  const names = table.fighters.slice(0, 3).map((f) => f.fighter.name);
  return {
    title: t.metaTitle(divisionName(table.name, await getLocale())),
    description: t.metaDescription(names, Math.max(0, table.fighters.length - 3)),
    alternates: await pageAlternates(paths.ranking(table.slug)),
  };
}

async function RankingView({ params }: Pick<Props, 'params'>) {
  const found = await load(params);
  if (!found) notFound();
  const { asOf, officialAsOf, all, table } = found;
  const { rankings, chrome } = await getT();
  const t = rankings.list;
  const locale = await getLocale();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <JsonLd
        data={breadcrumbs(locale, [
          { name: chrome.header.rankings, path: paths.rankings() },
          { name: divisionName(table.name, locale), path: paths.ranking(table.slug) },
        ])}
      />
      <p className="text-base">
        <Link href={paths.rankings()} className="link">
          {t.all}
        </Link>
      </p>
      <h1 className="headline mt-4 text-5xl sm:text-7xl">{divisionName(table.name, locale)}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        {rich(t.intro(table.fighters.length, formatDay(asOf, locale)), {
          link: (words) => (
            <Link href={paths.elo()} className="link">
              {words}
            </Link>
          ),
        })}
      </p>
      <div className="mt-8 mb-10">
        <ChipLinks
          label={t.lists}
          links={all.map(({ slug, name }) => ({
            href: paths.ranking(slug),
            label: divisionName(name, locale),
          }))}
          current={paths.ranking(table.slug)}
        />
      </div>
      <RankingList
        fighters={table.fighters}
        showDivision={table.slug.endsWith('pound-for-pound')}
        wide
      />
      {officialAsOf && (
        <p className="mt-4 text-sm text-muted">{t.official(formatDay(officialAsOf, locale))}</p>
      )}
    </div>
  );
}

export default function RankingPage({ params }: Props) {
  return (
    <Suspense fallback={<RankingSkeleton />}>
      <RankingView params={params} />
    </Suspense>
  );
}
