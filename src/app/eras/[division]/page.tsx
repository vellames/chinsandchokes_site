import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { FighterPhoto } from '@/components/atoms/fighter-photo/fighter-photo';
import { LinkMenu } from '@/components/molecules/link-menu/link-menu';
import { PhotoCredits } from '@/components/molecules/photo-credits/photo-credits';
import { EraTimeline } from '@/components/organisms/era-timeline/era-timeline';
import { ReignList } from '@/components/organisms/reign-list/reign-list';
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
  const { name, slug, years, reigns, widest, compared, agreed } = division;
  const names = new Set(reigns.map((r) => r.fighter.slug)).size;
  return (
    <>
      <header data-theme="dark" className="band">
        <div className="mx-auto max-w-6xl px-4 pt-7 pb-10 sm:px-6 sm:pt-9 sm:pb-12">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className="kicker text-lime">
              <Link href={paths.eras()} className="underline underline-offset-4 hover:no-underline">
                Eras
              </Link>{' '}
              · {name}
            </p>
            <LinkMenu
              label="Division"
              links={all.map((d) => ({ href: paths.era(d.slug), label: d.name }))}
              current={paths.era(slug)}
            />
          </div>
          <h1 className="headline mt-6 text-5xl sm:text-7xl">Who ruled {name.toLowerCase()}?</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed">{era.eraSummary(division)}</p>
          {division.eras.length > 0 && (
            <ol
              aria-label="The eras"
              className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {division.eras.map(({ fighter, from, to, years: length, bestElo, widestLead }) => (
                <li
                  key={`${fighter.slug}-${from}`}
                  className="flex gap-4 border-t-2 border-ink pt-4"
                >
                  <div className="w-24 shrink-0">
                    <FighterPhoto fighter={fighter} sizes="96px" eager />
                  </div>
                  <div className="flex min-w-0 flex-col items-start gap-1">
                    <span className="kicker bg-lime px-2.5 text-charcoal">
                      {from} to {to}
                    </span>
                    <Link
                      href={paths.fighter(fighter.slug)}
                      className="headline mt-1 text-3xl hover:underline"
                    >
                      {fighter.name}
                    </Link>
                    <span className="text-sm text-muted">{length} years as our No. 1</span>
                    <span className="text-sm text-muted">
                      Best year-end Elo {bestElo}
                      {widestLead !== null && ` · widest lead ${points(widestLead)}`}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </header>
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 pt-12 sm:px-6">
        <section>
          <h2 className="title">The whole story on one line</h2>
          <p className="mt-1 mb-5 max-w-3xl text-muted">
            One square per year. The top row is our No. 1. The bottom row says whether that same
            fighter had also won the division&apos;s last title fight.
          </p>
          <EraTimeline division={division} />
        </section>
        <section>
          <h2 className="title">Every No. 1, newest first</h2>
          <p className="mt-1 mb-5 max-w-3xl text-muted">
            One line per fighter instead of one per year. Open a line to see each year.
          </p>
          <ReignList division={division} />
        </section>
        <dl className="grid gap-x-8 gap-y-6 border-t-[3px] border-ink pt-5 sm:grid-cols-3">
          {compared > 0 && (
            <div className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-muted">
                years with a title fight on record where our No. 1 had also won the last one.
              </dt>
              <dd className="figure">
                {agreed} of {compared}
              </dd>
            </div>
          )}
          {widest?.second && widest.lead !== null && (
            <div className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-muted">
                the widest lead over our No. 2: {widest.first.fighter.name} over{' '}
                {widest.second.fighter.name}, {widest.year}.
              </dt>
              <dd className="figure">{points(widest.lead)}</dd>
            </div>
          )}
          <div className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-muted">
              have ended a year as our No. 1 since {years[0]?.year}.
            </dt>
            <dd className="figure">
              {names} {names === 1 ? 'fighter' : 'fighters'}
            </dd>
          </div>
        </dl>
        <div className="grid gap-x-10 gap-y-4 border-t border-line pt-5 text-sm text-muted sm:grid-cols-2">
          <p>
            <strong className="text-ink">Our No. 1.</strong> The highest Elo right after each
            fighter&apos;s last fight, among those whose last fight was in this division and no more
            than 18 months before the end of the year.
          </p>
          <p>
            <strong className="text-ink">Last title fight.</strong> Whoever won the division&apos;s
            most recent title fight, interim titles included. We don&apos;t track belts that were
            vacated or taken away, so that name can be someone who had already moved on.{' '}
            <Link href={`${paths.rankings()}#how`} className="link">
              How our Elo works
            </Link>
          </p>
        </div>
        <PhotoCredits fighters={division.eras.map((e) => e.fighter)} />
      </div>
    </>
  );
}

export default function EraPage({ params }: Pick<Props, 'params'>) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <EraView params={params} />
    </Suspense>
  );
}
