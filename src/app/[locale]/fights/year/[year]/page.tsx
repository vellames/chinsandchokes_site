import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Link } from '@/components/atoms/link/link';
import { SectionHeading } from '@/components/molecules/section-heading/section-heading';
import { EventList, YearLinks } from '@/components/organisms/event-list/event-list';
import { YearSkeleton } from '@/components/templates/record-skeleton/record-skeleton';
import { getFightEvents, yearsOf } from '@/modules/fights';
import { getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { paths } from '@/lib/site';

type Props = PageProps<'/[locale]/fights/year/[year]'>;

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
  const t = (await getT()).fights.year.meta;
  return {
    title: t.title(year),
    description: t.description(events.length, year),
    alternates: await pageAlternates(paths.fightYear(year)),
  };
}

async function YearView({ params }: Pick<Props, 'params'>) {
  const { year, years, events } = await load(params);
  if (events.length === 0) notFound();
  const t = (await getT()).fights.year;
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
          {t.back}
        </Link>
      </p>
      <h1 className="headline mt-4 text-5xl sm:text-7xl">{t.title(year)}</h1>
      {groups.map((promotion) => (
        <section key={promotion.slug} className="mt-12">
          <SectionHeading>{promotion.shortName}</SectionHeading>
          <EventList events={events.filter((event) => event.promotion.slug === promotion.slug)} />
        </section>
      ))}
      <section className="mt-16">
        <SectionHeading>{t.other}</SectionHeading>
        <YearLinks years={years} current={year} />
      </section>
    </div>
  );
}

export default function FightYearPage({ params }: Props) {
  return (
    <Suspense fallback={<YearSkeleton />}>
      <YearView params={params} />
    </Suspense>
  );
}
