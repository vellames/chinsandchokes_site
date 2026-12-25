import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ListingPage } from '@/components/templates/listing-page/listing-page';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import { parsePageNumber } from '@/application/pagination';
import { getLatestPage, getNavigation } from '@/modules/news';
import { getT } from '@/i18n/server';
import { storyAlternates } from '@/lib/alternates';
import { newsSections, paths } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = (await getT()).news;
  return { title, description, alternates: storyAlternates(paths.latest()) };
}

async function Latest({ searchParams }: Pick<PageProps<'/[locale]/news'>, 'searchParams'>) {
  const page = parsePageNumber((await searchParams).page);
  const [articles, categories] = await Promise.all([
    page === null ? null : getLatestPage(page),
    getNavigation(),
  ]);
  if (!articles) notFound();
  const t = (await getT()).news;
  return (
    <ListingPage
      kicker={t.allStories}
      title={t.title}
      articles={articles}
      pageHref={paths.latest}
      sections={newsSections(categories, t.latest)}
    />
  );
}

export default function LatestPage(props: PageProps<'/[locale]/news'>) {
  return (
    <Suspense fallback={<ListingSkeleton sections />}>
      <Latest searchParams={props.searchParams} />
    </Suspense>
  );
}
