import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { Link } from '@/components/atoms/link/link';
import { FightThumbs } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { CompareForm } from '@/components/organisms/compare-form/compare-form';
import { FighterChoices } from '@/components/organisms/fighter-choices/fighter-choices';
import { MatchupPickerSkeleton } from '@/components/organisms/search-skeleton/search-skeleton';
import { localePath } from '@/core/locale';
import { divisionName, getRankings, matchups, parseName, rating } from '@/modules/fights';
import { getLocale, getT, useT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { lookUpFighter } from '@/lib/look-up-fighter';
import { paths } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getT()).compare.meta;
  return {
    title: t.title,
    description: t.description,
    alternates: await pageAlternates(paths.compare()),
  };
}

async function Picker({ searchParams }: Pick<PageProps<'/[locale]/compare'>, 'searchParams'>) {
  const params = await searchParams;
  const [a, b] = [parseName(params.a), parseName(params.b)];
  const [rankings, first, second] = await Promise.all([
    getRankings(),
    a ? lookUpFighter(a) : null,
    b ? lookUpFighter(b) : null,
  ]);
  if (first?.fighter && second?.fighter && first.fighter.slug !== second.fighter.slug) {
    const pair = matchups.pairSlug(first.fighter.slug, second.fighter.slug);
    redirect(localePath(await getLocale(), paths.matchup(pair)));
  }
  const [t, locale] = [(await getT()).compare, await getLocale()];
  const divisions = rankings?.divisions ?? [];
  const suggestions = rating.rankedNames(rankings);
  const same = first?.fighter && first.fighter.slug === second?.fighter?.slug;
  const choose = (side: 'a' | 'b', slug: string) =>
    `${paths.compare()}?${new URLSearchParams({ a: side === 'a' ? slug : (a ?? ''), b: side === 'b' ? slug : (b ?? '') })}`;
  return (
    <>
      <CompareForm a={first?.value ?? ''} b={second?.value ?? ''} suggestions={suggestions} />
      <div aria-live="polite">
        {same && <p className="mt-6 text-lg">{t.same}</p>}
        {(
          [
            ['a', first],
            ['b', second],
          ] as const
        ).map(
          ([side, found]) =>
            found &&
            !found.fighter && (
              <FighterChoices key={side} found={found} href={(slug) => choose(side, slug)} />
            ),
        )}
      </div>
      {divisions.length > 0 && (
        <section className="mt-16">
          <h2 className="title">{t.topTwo}</h2>
          <ul className="card mt-5 grid gap-x-12 md:grid-cols-2">
            {divisions.map(({ slug, name, fighters: [top, next] }) =>
              top && next ? (
                <li key={slug} className="-mb-px border-b border-line">
                  <Link
                    href={paths.matchup(matchups.pairSlug(top.fighter.slug, next.fighter.slug))}
                    className="group flex items-center gap-3.5 px-4 py-3.5 -outline-offset-2 hover:bg-fill"
                  >
                    <FightThumbs fighters={[top.fighter, next.fighter]} />
                    <span className="min-w-0">
                      <span className="text-sm text-muted">{divisionName(name, locale)}</span>
                      <span className="block font-semibold group-hover:underline">
                        {t.versus(top.fighter.name, next.fighter.name)}
                      </span>
                    </span>
                  </Link>
                </li>
              ) : null,
            )}
          </ul>
        </section>
      )}
    </>
  );
}

export default function ComparePage({ searchParams }: PageProps<'/[locale]/compare'>) {
  const { compare: t, chrome } = useT();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-5xl sm:text-7xl">{t.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{t.intro}</p>
      <p className="mt-2 mb-7">
        <Link href={paths.path()} className="link inline-flex min-h-11 items-center">
          {chrome.footer.links.path}
        </Link>
      </p>
      <Suspense fallback={<MatchupPickerSkeleton />}>
        <Picker searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
