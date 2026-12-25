import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { JsonLd } from '@/components/atoms/json-ld/json-ld';
import { Link } from '@/components/atoms/link/link';
import { FightList } from '@/components/organisms/fight-list/fight-list';
import { EventSkeleton } from '@/components/templates/record-skeleton/record-skeleton';
import { getFightEvent, getFightEvents, story } from '@/modules/fights';
import { rich } from '@/i18n/rich';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { breadcrumbs, eventData } from '@/lib/structured-data';

type Props = PageProps<'/[locale]/fights/[event]'>;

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
  const [t, locale] = [(await getT()).fights.event.meta, await getLocale()];
  return {
    title: t.title(event.name),
    description: t.description(fights.length, event.name, formatDay(event.date, locale)),
    alternates: await pageAlternates(paths.fightEvent(event.slug)),
  };
}

async function EventView({ params }: Pick<Props, 'params'>) {
  const { event: slug } = await params;
  const result = await getFightEvent(slug);
  if (!result) notFound();
  const { event, fights } = result;
  const place = [event.venue, event.city].filter(Boolean).join(', ');
  const disagreed = fights.filter((f) => f.aiDisagrees);
  const [{ fights: words, chrome }, locale] = [await getT(), await getLocale()];
  const t = words.event;
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <JsonLd data={eventData(locale, event)} />
      <JsonLd
        data={breadcrumbs(locale, [
          { name: chrome.footer.links.fights, path: paths.fights() },
          { name: event.name, path: paths.fightEvent(event.slug) },
        ])}
      />
      <header className="mb-10">
        <p className="text-sm text-muted">
          {rich(t.where(formatDay(event.date, locale), place), {
            link: (words) => (
              <Link href={paths.fights()} className="link">
                {words}
              </Link>
            ),
          })}
        </p>
        <h1 className="headline mt-4 text-5xl sm:text-7xl">{event.name}</h1>
        {disagreed.length > 0 && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {t.disagreed(
              story.list(
                disagreed.map((fight) => story.matchup(fight, locale)),
                locale,
              ),
            )}
          </p>
        )}
      </header>
      <FightList fights={fights} />
    </div>
  );
}

export default function FightEventPage({ params }: Props) {
  return (
    <Suspense fallback={<EventSkeleton />}>
      <EventView params={params} />
    </Suspense>
  );
}
