import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ChipLinks } from '@/components/molecules/chip-links/chip-links';
import { EraTimeline } from '@/components/organisms/era-timeline/era-timeline';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import { eras as era, getEras } from '@/modules/fights';
import { paths } from '@/lib/site';

type Props = PageProps<'/eras/[division]'>;

export async function generateStaticParams() {
  const divisions = (await getEras()).map(({ slug }) => ({ division: slug }));
  return divisions.length > 0 ? divisions : [{ division: 'none' }];
}

async function load(params: Props['params']) {
  const { division } = await params;
  const all = await getEras();
  const found = all.find((d) => d.slug === division);
  return found ? { all, division: found } : null;
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { name, slug, longest } = found.division;
  return {
    title: `UFC ${name} eras: our Elo No. 1 year by year`,
    description: `Who led the ${name.toLowerCase()} division at the end of every year, next to who had won the last title fight.${longest ? ` ${longest.fighter.name} stayed on top the longest: ${era.reignText(longest)}.` : ''}`,
    alternates: { canonical: paths.era(slug) },
  };
}

const points = (n: number) => `${n} ${n === 1 ? 'point' : 'points'}`;

async function EraView({ params }: Pick<Props, 'params'>) {
  const found = await load(params);
  if (!found) notFound();
  const { all, division } = found;
  const { name, slug, years, longest, widest, compared, agreed } = division;
  const splits = years.filter((y) => y.differs).reverse();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <p className="text-base">
        <Link href={paths.eras()} className="link">
          All divisions
        </Link>
      </p>
      <h1 className="headline mt-4 text-4xl sm:text-6xl">{name} eras</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        A title fight says who won one night. Our Elo says who had the best results. Most years the
        same name is on both. The years it isn&apos;t are the stories.
      </p>
      <div className="mt-8">
        <ChipLinks
          label="Divisions"
          links={all.map((d) => ({ href: paths.era(d.slug), label: d.name }))}
          current={paths.era(slug)}
        />
      </div>
      <dl className="mt-8 grid gap-px overflow-hidden rounded-[0.625rem] border border-line bg-line sm:grid-cols-3">
        {longest && (
          <div className="flex items-center gap-3.5 bg-card p-4 sm:p-5">
            <FighterThumb fighter={longest.fighter} className="size-14" />
            <div className="flex flex-col">
              <dt className="text-sm text-muted">Longest time as our No. 1</dt>
              <dd>
                <span className="subtitle block">{longest.fighter.name}</span>
                <span className="block text-sm text-muted">{era.reignText(longest)}</span>
              </dd>
            </div>
          </div>
        )}
        {compared > 0 && (
          <div className="flex flex-col-reverse justify-end bg-card p-4 sm:p-5">
            <dt className="mt-1 text-sm text-muted">
              years where our No. 1 had also won the last title fight
            </dt>
            <dd className="figure">
              {agreed} of {compared}
            </dd>
          </div>
        )}
        {widest?.second && widest.lead !== null && (
          <div className="flex flex-col-reverse justify-end bg-card p-4 sm:p-5">
            <dt className="mt-1 text-sm text-muted">
              the widest lead over our No. 2: {widest.first.fighter.name} over{' '}
              {widest.second.fighter.name}, {widest.year}
            </dt>
            <dd className="figure">{points(widest.lead)}</dd>
          </div>
        )}
      </dl>
      <section className="mt-12">
        <h2 className="title mb-5">Year by year</h2>
        <EraTimeline division={division} />
      </section>
      <div className="mt-14 grid gap-x-8 gap-y-12 lg:grid-cols-2">
        <section>
          <h2 className="title">The eras</h2>
          <p className="mt-1 mb-5 text-muted">
            Our No. 1 for {era.ERA_YEARS} years or more in a row.
          </p>
          {division.eras.length === 0 ? (
            <p className="text-muted">Nobody stayed on top for three years in a row yet.</p>
          ) : (
            <ol className="card">
              {division.eras.map(({ fighter, from, to, bestElo, widestLead }) => (
                <li key={`${fighter.slug}-${from}`} className="-mb-px border-b border-line">
                  <Link
                    href={paths.fighter(fighter.slug)}
                    className="group flex items-center gap-3.5 px-4 py-3 -outline-offset-2 hover:bg-fill"
                  >
                    <FighterThumb fighter={fighter} />
                    <span className="min-w-0 grow">
                      <span className="block font-semibold group-hover:underline">
                        {fighter.name}
                      </span>
                      <span className="block text-sm text-muted">
                        Best year-end Elo {bestElo}.
                        {widestLead !== null && ` Widest lead ${points(widestLead)}.`}
                      </span>
                    </span>
                    <span className="text-lg font-bold whitespace-nowrap tabular-nums">
                      {from}–{to}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </section>
        <section>
          <h2 className="title">When the title fight and our number disagreed</h2>
          <p className="mt-1 mb-5 text-muted">At the end of each of these years.</p>
          {splits.length === 0 ? (
            <p className="text-muted">They never did: every year, the same name.</p>
          ) : (
            <ul className="card">
              {splits.map(({ year, belt, first }) => (
                <li key={year} className="-mb-px flex gap-4 border-b border-line px-4 py-3">
                  <span className="w-11 shrink-0 font-bold tabular-nums">{year}</span>
                  <span>
                    {belt?.name} had won the last title fight. Our No. 1 was {first.fighter.name}.
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <p className="mt-10 max-w-3xl text-sm text-muted">
        How we count. Our No. 1 is the highest Elo, right after each fighter&apos;s last fight,
        among those whose last fight was in this division and no more than 18 months before the end
        of the year. The other name is whoever won the division&apos;s most recent title fight,
        interim titles included. We don&apos;t track belts that were vacated or taken away, so that
        name can be someone who had already moved on.{' '}
        <Link href={`${paths.rankings()}#how`} className="link">
          How our Elo works
        </Link>
      </p>
    </div>
  );
}

export default function EraPage({ params }: Pick<Props, 'params'>) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <EraView params={params} />
    </Suspense>
  );
}
