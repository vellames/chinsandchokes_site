import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ListingPage } from '@/components/templates/listing-page/listing-page';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import { parsePageNumber } from '@/application/pagination';
import { getCategoryPage, getNavigation } from '@/modules/news';
import { getT } from '@/i18n/server';
import { storyAlternates } from '@/lib/alternates';
import { newsSections, paths } from '@/lib/site';

type Props = PageProps<'/[locale]/category/[slug]'>;

export async function generateStaticParams() {
  const categories = await getNavigation();
  // Cache Components needs at least one entry; an unknown slug simply renders the 404.
  return categories.length > 0 ? categories.map(({ slug }) => ({ slug })) : [{ slug: 'news' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getCategoryPage(slug, 1);
  if (!result) return {};
  return {
    title: result.category.name,
    description: result.category.description ?? undefined,
    alternates: storyAlternates(paths.category(slug)),
  };
}

async function Category({ params, searchParams }: Props) {
  const { slug } = await params;
  const page = parsePageNumber((await searchParams).page);
  const [result, categories] = await Promise.all([
    page === null ? null : getCategoryPage(slug, page),
    getNavigation(),
  ]);
  if (!result) notFound();
  const t = (await getT()).news;
  return (
    <ListingPage
      kicker={t.section}
      title={result.category.name}
      description={result.category.description}
      articles={result.articles}
      pageHref={(p) => paths.category(slug, p)}
      sections={newsSections(categories, t.latest)}
    />
  );
}

export default function CategoryPage(props: Props) {
  return (
    <Suspense fallback={<ListingSkeleton sections />}>
      <Category {...props} />
    </Suspense>
  );
}
