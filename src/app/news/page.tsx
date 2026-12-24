import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ListingPage } from '@/components/templates/listing-page/listing-page';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import { parsePageNumber } from '@/application/pagination';
import { getLatestPage, getNavigation } from '@/modules/news';
import { newsSections, paths } from '@/lib/site';

export const metadata: Metadata = {
  title: 'News and breakdowns',
  description: 'Every story, newest first.',
  alternates: { canonical: paths.latest() },
};

async function Latest({ searchParams }: Pick<PageProps<'/news'>, 'searchParams'>) {
  const page = parsePageNumber((await searchParams).page);
  const [articles, categories] = await Promise.all([
    page === null ? null : getLatestPage(page),
    getNavigation(),
  ]);
  if (!articles) notFound();
  return (
    <ListingPage
      kicker="All stories"
      title="News and breakdowns"
      articles={articles}
      pageHref={paths.latest}
      sections={newsSections(categories)}
    />
  );
}

export default function LatestPage(props: PageProps<'/news'>) {
  return (
    <Suspense fallback={<ListingSkeleton sections />}>
      <Latest searchParams={props.searchParams} />
    </Suspense>
  );
}
