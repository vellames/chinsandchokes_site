import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { FightList } from '@/components/organisms/fight-list/fight-list';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import { getFightEvent, getFightEvents, story } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

type Props = PageProps<'/fights/[event]'>;

const PRERENDERED = 20;

export async function generateStaticParams() {
  const events = await getFightEvents();
  // The newest cards are ready at deploy; the others render on their first visit and are then cached.
  // Cache Components needs at least one entry; an unknown slug simply renders the 404.
  return events.length > 0
    ? events.slice(0, PRERENDERED).map(({ slug }) => ({ event: slug }))
    : [{ event: 'none' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { event: slug } = await params;
  const result = await getFightEvent(slug);
  if (!result) return {};
  const { event, fights } = result;
  return {
    title: `${event.name} scorecards, round by round`,
    description: `All ${fights.length} fights from ${event.name} (${formatDay(event.date)}): results, official scorecards and our AI judge.`,
    alternates: { canonical: paths.fightEvent(event.slug) },
  };
}

async function EventView({ params }: Pick<Props, 'params'>) {
  const { event: slug } = await params;
  const result = await getFightEvent(slug);
  if (!result) notFound();
  const { event, fights } = result;
  const place = [event.venue, event.city].filter(Boolean).join(', ');
  const disagreed = fights.filter((f) => f.aiDisagrees);
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <header className="mb-10">
        <p className="text-sm text-muted">
          <Link href={paths.fights()} className="link">
            All fights
          </Link>{' '}
          · {formatDay(event.date)}
          {place && ` · ${place}`}
        </p>
        <h1 className="headline mt-4 text-5xl sm:text-7xl">{event.name}</h1>
        {disagreed.length > 0 && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Our AI judge saw a different winner in {story.list(disagreed.map(story.matchup))}.
          </p>
        )}
      </header>
      <FightList fights={fights} />
    </div>
  );
}

export default function FightEventPage({ params }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <EventView params={params} />
    </Suspense>
  );
}
