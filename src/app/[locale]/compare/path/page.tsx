import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Link } from '@/components/atoms/link/link';
import { PairForm } from '@/components/molecules/pair-form/pair-form';
import { PhotoCredits } from '@/components/molecules/photo-credits/photo-credits';
import { FighterChoices } from '@/components/organisms/fighter-choices/fighter-choices';
import { ShareBar } from '@/components/organisms/share-bar/share-bar';
import { SurpriseButton } from '@/components/organisms/surprise-button/surprise-button';
import { WinChain } from '@/components/organisms/win-chain/win-chain';
import { PathSkeleton } from '@/components/templates/poster-skeleton/poster-skeleton';
import { findPath, getRankings, getStrangePaths, parseName, rating, story } from '@/modules/fights';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { lookUpFighter } from '@/lib/look-up-fighter';
import { paths, pageUrl } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getT()).path.meta;
  return {
    title: t.title,
    description: t.description,
    alternates: await pageAlternates(paths.path()),
  };
}

async function View({ searchParams }: Pick<PageProps<'/[locale]/compare/path'>, 'searchParams'>) {
  const [params, strange, rankings] = await Promise.all([
    searchParams,
    getStrangePaths(),
    getRankings(),
  ]);
  const [typedFrom, typedTo] = [parseName(params.from), parseName(params.to)];
  const opening = typedFrom || typedTo ? null : strange.featured[0];
  const from = typedFrom ?? opening?.from.slug ?? null;
  const to = typedTo ?? opening?.to.slug ?? null;
  const [first, second] = await Promise.all([
    from ? lookUpFighter(from) : null,
    to ? lookUpFighter(to) : null,
  ]);
  const [a, b] = [first?.fighter, second?.fighter];
  const same = a && a.slug === b?.slug;
  const path = a && b && !same ? await findPath(a.slug, b.slug) : null;
  const [{ path: t, compare }, locale] = [await getT(), await getLocale()];
  const others = strange.featured.filter(
    (other) => other.from.slug !== a?.slug || other.to.slug !== b?.slug,
  );
  const steps = path?.fights?.length ?? 0;
  const title =
    !path || !a || !b
      ? t.title
      : path.fights
        ? t.found.title(a.name, b.name, steps)
        : t.none.title(a.name, b.name);
  return (
    <>
      <header data-theme="dark" className="band">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-12 sm:pb-14">
          <p className="kicker text-lime">{t.kicker}</p>
          <h1 className="headline mt-3 max-w-4xl text-balance text-5xl sm:text-7xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {!path ? t.intro : path.fights ? t.found.text(steps, path.met) : t.none.text}
          </p>
          {path && !path.fights && a && b && (
            <Link href={paths.path(b.slug, a.slug)} className="chip mt-5 w-fit">
              {t.none.reverse}
            </Link>
          )}
          <div className="mt-8">
            <PairForm
              action={paths.path()}
              fields={[
                { name: 'from', label: t.form.from, value: first?.value ?? '' },
                { name: 'to', label: t.form.to, value: second?.value ?? '' },
              ]}
              submit={t.form.submit}
              suggestions={rating.rankedNames(rankings)}
            />
          </div>
          <div aria-live="polite">
            {same && <p className="mt-6 text-lg">{compare.same}</p>}
            {first && !first.fighter && (
              <FighterChoices found={first} href={(slug) => paths.path(slug, to ?? '')} />
            )}
            {second && !second.fighter && (
              <FighterChoices found={second} href={(slug) => paths.path(from ?? '', slug)} />
            )}
          </div>
          {path?.fights && <WinChain fights={path.fights} label={t.kicker} />}
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        {others.length > 0 && (
          <>
            <h2 className="title">{t.more.title}</h2>
            <ul className="card mt-5">
              {others.map(({ from: start, to: end, steps: length, through }) => (
                <li key={`${start.slug}-${end.slug}`} className="-mb-px border-b border-line">
                  <Link
                    href={paths.path(start.slug, end.slug)}
                    className="group flex items-center justify-between gap-4 py-3.5 -outline-offset-2 hover:bg-fill sm:px-1"
                  >
                    <span className="min-w-0">
                      <span className="block font-semibold group-hover:underline">
                        {t.more.pair(start.name, end.name)}
                      </span>
                      {through.length > 0 && (
                        <span className="block text-sm text-muted">
                          {t.more.through(
                            story.list(
                              through.map((f) => f.shortName),
                              locale,
                            ),
                          )}
                        </span>
                      )}
                    </span>
                    <span className="num shrink-0 uppercase">{t.more.steps(length)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="mt-4 max-w-3xl text-sm text-muted">{t.note}</p>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {strange.surprises.length > 0 && (
            <SurpriseButton hrefs={strange.surprises.map((s) => paths.path(s.from, s.to))}>
              {t.more.surprise}
            </SurpriseButton>
          )}
          {path?.fights && a && b && (
            <ShareBar url={pageUrl(locale, paths.path(a.slug, b.slug))} title={title} />
          )}
        </div>
        {path?.fights && (
          <PhotoCredits
            className="mt-8"
            fighters={[
              ...new Map(
                path.fights
                  .flatMap(({ fighters }) => [fighters.a, fighters.b])
                  .map((f) => [f.slug, f]),
              ).values(),
            ]}
          />
        )}
      </section>
    </>
  );
}

export default function PathPage({ searchParams }: PageProps<'/[locale]/compare/path'>) {
  return (
    <Suspense fallback={<PathSkeleton />}>
      <View searchParams={searchParams} />
    </Suspense>
  );
}
