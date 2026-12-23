import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { SectionHeading } from '@/components/molecules/section-heading/section-heading';
import { EventList, YearLinks } from '@/components/organisms/event-list/event-list';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import { getFightEvents, yearsOf } from '@/modules/fights';
import { paths } from '@/lib/site';

type Props = PageProps<'/fights/year/[year]'>;

export async function generateStaticParams() {
  const years = yearsOf(await getFightEvents());
  return years.length > 0 ? years.map((year) => ({ year })) : [{ year: 'none' }];
}

async function load(params: Props['params']) {
  const { year } = await params;
  const all = await getFightEvents();
  return {
    year,
    years: yearsOf(all),
    events: all.filter((event) => event.date.startsWith(`${year}-`)),
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year, events } = await load(params);
  if (events.length === 0) return {};
  return {
    title: `UFC events in ${year}: results and scorecards`,
    description: `All ${events.length} UFC, Contender Series and Road to UFC events we cover from ${year}, with results, official scorecards and our AI judge.`,
    alternates: { canonical: paths.fightYear(year) },
  };
}

async function YearView({ params }: Pick<Props, 'params'>) {
  const { year, years, events } = await load(params);
  if (events.length === 0) notFound();
  const promotions = new Map(events.map((event) => [event.promotion.slug, event.promotion]));
  // The UFC first, then the rest by name.
  const groups = [...promotions.values()].sort(
    (x, y) =>
      Number(y.slug === 'ufc') - Number(x.slug === 'ufc') || x.shortName.localeCompare(y.shortName),
  );
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <p className="text-base">
        <Link href={paths.fights()} className="link">
          All fights
        </Link>
      </p>
      <h1 className="headline mt-4 text-4xl sm:text-6xl">Events in {year}</h1>
      {groups.map((promotion) => (
        <section key={promotion.slug} className="mt-12">
          <SectionHeading>{promotion.shortName}</SectionHeading>
          <EventList events={events.filter((event) => event.promotion.slug === promotion.slug)} />
        </section>
      ))}
      <section className="mt-16">
        <SectionHeading>Other years</SectionHeading>
        <YearLinks years={years} current={year} />
      </section>
    </div>
  );
}

export default function FightYearPage({ params }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <YearView params={params} />
    </Suspense>
  );
}
