import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { FighterThumb, FightThumbs } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { CompareForm } from '@/components/organisms/compare-form/compare-form';
import {
  career,
  findFighterByName,
  getRankings,
  matchups,
  parseName,
  rating,
} from '@/modules/fights';
import { paths } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Compare two UFC fighters',
  description:
    'Pick any two fighters: who our Elo favors, the numbers side by side, and the opponents they share.',
  alternates: { canonical: paths.compare() },
};

const MOST_CHOICES = 12;

async function lookUp(name: string) {
  const { fighter, choices } = await findFighterByName(name);
  // The box keeps the slug of a fighter with a namesake, or submitting it would ask again which one.
  const shared = fighter?.slug === name && (await findFighterByName(fighter.name)).fighter === null;
  return {
    name,
    fighter,
    value: fighter && !shared ? fighter.name : name,
    choices: choices.slice(0, MOST_CHOICES),
  };
}

async function Picker({ searchParams }: Pick<PageProps<'/compare'>, 'searchParams'>) {
  const params = await searchParams;
  const [a, b] = [parseName(params.a), parseName(params.b)];
  const [rankings, first, second] = await Promise.all([
    getRankings(),
    a ? lookUp(a) : null,
    b ? lookUp(b) : null,
  ]);
  if (first?.fighter && second?.fighter && first.fighter.slug !== second.fighter.slug) {
    redirect(paths.matchup(matchups.pairSlug(first.fighter.slug, second.fighter.slug)));
  }
  const divisions = rankings?.divisions ?? [];
  const suggestions = rating.rankedNames(rankings);
  const same = first?.fighter && first.fighter.slug === second?.fighter?.slug;
  const choose = (side: 'a' | 'b', slug: string) =>
    `${paths.compare()}?${new URLSearchParams({ a: side === 'a' ? slug : (a ?? ''), b: side === 'b' ? slug : (b ?? '') })}`;
  return (
    <>
      <CompareForm a={first?.value ?? ''} b={second?.value ?? ''} suggestions={suggestions} />
      <div aria-live="polite">
        {same && (
          <p className="mt-6 text-lg">
            That&apos;s the same fighter twice. Pick someone else for one side.
          </p>
        )}
        {(
          [
            ['a', first],
            ['b', second],
          ] as const
        ).map(
          ([side, found]) =>
            found &&
            !found.fighter && (
              <div key={side} className="mt-8">
                <p className="text-lg">
                  {found.choices.length > 0
                    ? `Which “${found.name}”?`
                    : `No fighter matches “${found.name}”. Check the spelling, or try only the last name.`}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {found.choices.map((f) => (
                    <li key={f.slug}>
                      <Link
                        href={choose(side, f.slug)}
                        className="flex items-center gap-3 card py-2 pr-4 pl-2 font-semibold hover:border-edge"
                      >
                        <FighterThumb fighter={f} />
                        <span>
                          {f.name}
                          <span className="block text-sm font-normal text-muted">
                            {[f.country, career.summaryRecord(f)].filter(Boolean).join(', ')}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {found.choices.length === MOST_CHOICES && (
                  <p className="mt-3 text-sm text-muted">Not in the list? Type the full name.</p>
                )}
              </div>
            ),
        )}
      </div>
      {divisions.length > 0 && (
        <section className="mt-16">
          <h2 className="title">Our No. 1 against our No. 2</h2>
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
                      <span className="text-sm text-muted">{name}</span>
                      <span className="block font-semibold group-hover:underline">
                        {top.fighter.name} vs. {next.fighter.name}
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

export default function ComparePage({ searchParams }: PageProps<'/compare'>) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-5xl sm:text-7xl">Compare two fighters</h1>
      <p className="mt-5 mb-9 max-w-2xl text-lg leading-relaxed text-muted">
        See who our Elo favors, the numbers side by side, and what happened against the opponents
        they share.
      </p>
      <Suspense
        fallback={
          <div className="h-[40rem] animate-pulse bg-card" aria-busy="true" aria-label="Loading" />
        }
      >
        <Picker searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
