import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Link } from '@/components/atoms/link/link';
import { FighterPhoto } from '@/components/atoms/fighter-photo/fighter-photo';
import { LinkMenu } from '@/components/molecules/link-menu/link-menu';
import { PhotoCredits } from '@/components/molecules/photo-credits/photo-credits';
import { EraTimeline } from '@/components/organisms/era-timeline/era-timeline';
import { ReignList } from '@/components/organisms/reign-list/reign-list';
import { EraSkeleton } from '@/components/templates/poster-skeleton/poster-skeleton';
import { divisionName, eras as era, getEras } from '@/modules/fights';
import { rich } from '@/i18n/rich';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { paths } from '@/lib/site';

type Props = PageProps<'/[locale]/eras/[division]'>;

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
  const { slug, longest } = found.division;
  const t = (await getT()).eras.division;
  const locale = await getLocale();
  const name = divisionName(found.division.name, locale);
  return {
    title: t.metaTitle(name),
    description: t.metaDescription(
      name,
      longest && { name: longest.fighter.name, reign: era.reignText(longest, locale) },
    ),
    alternates: await pageAlternates(paths.era(slug)),
  };
}

const strong = (words: string) => <strong className="text-ink">{words}</strong>;

async function EraView({ params }: Pick<Props, 'params'>) {
  const found = await load(params);
  if (!found) notFound();
  const { all, division } = found;
  const { slug, years, reigns, widest, compared, agreed } = division;
  const t = (await getT()).eras.division;
  const locale = await getLocale();
  const name = divisionName(division.name, locale);
  const names = new Set(reigns.map((r) => r.fighter.slug)).size;
  return (
    <>
      <header data-theme="dark" className="band">
        <div className="mx-auto max-w-6xl px-4 pt-7 pb-10 sm:px-6 sm:pt-9 sm:pb-12">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className="kicker text-lime">
              {rich(t.kicker(name), {
                eras: (words) => (
                  <Link
                    href={paths.eras()}
                    className="underline underline-offset-4 hover:no-underline"
                  >
                    {words}
                  </Link>
                ),
              })}
            </p>
            <LinkMenu
              label={t.menu}
              links={all.map((d) => ({
                href: paths.era(d.slug),
                label: divisionName(d.name, locale),
              }))}
              current={paths.era(slug)}
            />
          </div>
          <h1 className="headline mt-6 text-5xl sm:text-7xl">{t.title(name)}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed">
            {era.eraSummary(division, locale)}
          </p>
          {division.eras.length > 0 && (
            <ol
              aria-label={t.eras}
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
                    <span className="kicker bg-lime px-2.5 text-charcoal">{t.span(from, to)}</span>
                    <Link
                      href={paths.fighter(fighter.slug)}
                      className="headline mt-1 text-3xl hover:underline"
                    >
                      {fighter.name}
                    </Link>
                    <span className="text-sm text-muted">{t.asNo1(length)}</span>
                    <span className="text-sm text-muted">{t.best(bestElo, widestLead)}</span>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </header>
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 pt-12 sm:px-6">
        <section>
          <h2 className="title">{t.line.title}</h2>
          <p className="mt-1 mb-5 max-w-3xl text-muted">{t.line.text}</p>
          <EraTimeline division={division} />
        </section>
        <section>
          <h2 className="title">{t.reigns.title}</h2>
          <p className="mt-1 mb-5 max-w-3xl text-muted">{t.reigns.text}</p>
          <ReignList division={division} />
        </section>
        <dl className="grid gap-x-8 gap-y-6 border-t-[3px] border-ink pt-5 sm:grid-cols-3">
          {compared > 0 && (
            <div className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-muted">{t.facts.agreed.text}</dt>
              <dd className="figure">{t.facts.agreed.figure(agreed, compared)}</dd>
            </div>
          )}
          {widest?.second && widest.lead !== null && (
            <div className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-muted">
                {t.facts.lead.text(
                  widest.first.fighter.name,
                  widest.second.fighter.name,
                  widest.year,
                )}
              </dt>
              <dd className="figure">{t.facts.lead.figure(widest.lead)}</dd>
            </div>
          )}
          <div className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-muted">{t.facts.names.text(years[0]?.year)}</dt>
            <dd className="figure">{t.facts.names.figure(names)}</dd>
          </div>
        </dl>
        <div className="grid gap-x-10 gap-y-4 border-t border-line pt-5 text-sm text-muted sm:grid-cols-2">
          <p>{rich(t.notes.no1, { strong })}</p>
          <p>
            {rich(t.notes.title, {
              strong,
              link: (words) => (
                <Link href={paths.elo()} className="link">
                  {words}
                </Link>
              ),
            })}
          </p>
        </div>
        <PhotoCredits fighters={division.eras.map((e) => e.fighter)} />
      </div>
    </>
  );
}

export default function EraPage({ params }: Pick<Props, 'params'>) {
  return (
    <Suspense fallback={<EraSkeleton />}>
      <EraView params={params} />
    </Suspense>
  );
}
