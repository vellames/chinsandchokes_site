import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { GroupView } from '@/components/organisms/group-view/group-view';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import { getGroup, getGroupTables, getTeamRecord } from '@/modules/fights';
import { paths } from '@/lib/site';

type Props = PageProps<'/teams/[slug]'>;

/** Men and women on the list of the best ever, at most. */
const BEST = 150;
const PRERENDERED = 5;
const FIGHTS = 60;

export async function generateStaticParams() {
  // The top of the table is prerendered; every other page renders on its first visit and is then cached.
  const { today } = await getGroupTables('team');
  return today.length > 0
    ? today.slice(0, PRERENDERED).map(({ slug }) => ({ slug }))
    : [{ slug: 'none' }];
}

const load = async (params: Props['params']) => getGroup('team', (await params).slug, BEST);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const view = await load(params);
  if (!view) return {};
  const names = [...view.men.best.slice(0, 2), ...view.women.best.slice(0, 1)].map((f) => f.name);
  return {
    title: `${view.name}: UFC record, fighters and fights`,
    description: `How ${view.name} does in the UFC: wins, losses, fights and fighters by our Elo${names.length > 0 ? `, with ${names.join(', ')}${view.size > names.length ? ' and more' : ''}` : ''}.`,
    alternates: { canonical: paths.team(view.slug) },
  };
}

async function View({ params }: Pick<Props, 'params'>) {
  const view = await load(params);
  if (!view) notFound();
  return <GroupView view={view} kind="team" record={await getTeamRecord(view.name, FIGHTS)} />;
}

export default function TeamPage({ params }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <View params={params} />
    </Suspense>
  );
}
