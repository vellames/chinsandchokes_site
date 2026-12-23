import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { GroupView } from '@/components/organisms/group-view/group-view';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import { getGroup, getGroupTables } from '@/modules/fights';
import { paths } from '@/lib/site';

type Props = PageProps<'/countries/[slug]'>;

/** Men and women on the list of the best ever, at most. */
const BEST = 50;
const PRERENDERED = 5;

export async function generateStaticParams() {
  // The top of the table is prerendered; every other page renders on its first visit and is then cached.
  const { today } = await getGroupTables('country');
  return today.length > 0
    ? today.slice(0, PRERENDERED).map(({ slug }) => ({ slug }))
    : [{ slug: 'none' }];
}

const load = async (params: Props['params']) => getGroup('country', (await params).slug, BEST);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const view = await load(params);
  if (!view) return {};
  const names = [...view.men.best.slice(0, 2), ...view.women.best.slice(0, 1)].map((f) => f.name);
  return {
    title: `${view.name}: best UFC fighters, today and all time`,
    description: `The UFC fighters of ${view.name} by our Elo, today and in history${names.length > 0 ? `, with ${names.join(', ')}${view.size > names.length ? ' and more' : ''}` : ''}.`,
    alternates: { canonical: paths.country(view.slug) },
  };
}

async function View({ params }: Pick<Props, 'params'>) {
  const view = await load(params);
  if (!view) notFound();
  return <GroupView view={view} kind="country" />;
}

export default function CountryPage({ params }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <View params={params} />
    </Suspense>
  );
}
