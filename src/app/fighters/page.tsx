import type { Metadata } from 'next';
import Form from 'next/form';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Suspense } from 'react';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { Pagination } from '@/components/molecules/pagination/pagination';
import {
  career,
  findFighterByName,
  MAX_NAME_LENGTH,
  parseLetter,
  parseName,
  searchFighters,
} from '@/modules/fights';
import { parsePageNumber } from '@/application/pagination';
import { paths } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Fighters: records, stats and every fight',
  description:
    'Find any fighter who has fought in the UFC: professional record, stats, and each fight round by round.',
  alternates: { canonical: paths.fighters() },
};

const LETTERS = [...'abcdefghijklmnopqrstuvwxyz'];

function listHref(name: string | null, letter: string | null, page = 1): string {
  const params = new URLSearchParams();
  if (name) params.set('name', name);
  else if (letter) params.set('letter', letter);
  if (page > 1) params.set('page', String(page));
  const query = params.toString();
  return query ? `${paths.fighters()}?${query}` : paths.fighters();
}

async function Results({ searchParams }: { searchParams: PageProps<'/fighters'>['searchParams'] }) {
  const params = await searchParams;
  const name = parseName(params.name);
  const letter = name ? null : parseLetter(params.letter);
  const page = parsePageNumber(params.page);
  if (page === null) notFound();
  const { fighter: only } = name && page === 1 ? await findFighterByName(name) : { fighter: null };
  if (only) redirect(paths.fighter(only.slug));
  const results = await searchFighters(name, letter, page);
  if (!results) notFound();
  return (
    <>
      <Form
        action={paths.fighters()}
        scroll={false}
        role="search"
        className="flex max-w-xl items-end gap-2"
      >
        <div className="grow">
          <label htmlFor="name" className="mb-1.5 block text-sm text-muted">
            Fighter&apos;s name
          </label>
          <input
            key={name}
            id="name"
            name="name"
            type="search"
            defaultValue={name ?? ''}
            maxLength={MAX_NAME_LENGTH}
            className="h-11 w-full field px-3"
          />
        </div>
        <button type="submit" className="h-11 cursor-pointer btn px-5">
          Search
        </button>
      </Form>
      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="First letter of the first name">
        {LETTERS.map((value) => (
          <li key={value}>
            <Link
              href={listHref(null, value)}
              scroll={false}
              aria-current={value === letter ? 'true' : undefined}
              className="chip !size-11 !rounded-lg !px-0 uppercase"
            >
              {value}
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="title mt-12 mb-5">
        {results.total.toLocaleString('en-US')} {results.total === 1 ? 'fighter' : 'fighters'}
        {name && ` for “${name}”`}
        {letter && ` starting with ${letter.toUpperCase()}`}
      </h2>
      {results.items.length === 0 ? (
        <p className="border-t border-line py-8 text-muted">
          No one matches. Check the spelling, or try only the last name.
        </p>
      ) : (
        <ul className="card grid gap-x-12 md:grid-cols-2">
          {results.items.map((fighter) => (
            <li key={fighter.slug} className="-mb-px border-b border-line">
              <Link
                href={paths.fighter(fighter.slug)}
                className="group flex items-center gap-3.5 px-4 py-3 -outline-offset-2 hover:bg-fill"
              >
                <FighterThumb fighter={fighter} />
                <span className="min-w-0 grow">
                  <span className="block font-semibold group-hover:underline">{fighter.name}</span>
                  {fighter.country && <span className="text-sm text-muted">{fighter.country}</span>}
                </span>
                <span className="shrink-0 font-semibold">{career.summaryRecord(fighter)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Pagination
        page={results.page}
        pageCount={results.pageCount}
        href={(p) => listHref(name, letter, p)}
        labels={['Previous', 'Next']}
      />
    </>
  );
}

function ResultsSkeleton() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading fighters">
      <div className="h-16 w-full max-w-xl bg-fill" />
      <div className="mt-6 h-11 w-2/3 bg-card" />
      <div className="mt-12 h-[60rem] bg-card" />
    </div>
  );
}

export default function FightersPage({ searchParams }: PageProps<'/fighters'>) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-4xl sm:text-6xl">Fighters</h1>
      <p className="mt-5 mb-9 max-w-2xl text-lg leading-relaxed text-muted">
        Everyone who has fought in the UFC, on the Contender Series or on Road to UFC. Open a name
        for the record, the numbers and each fight.
      </p>
      <Suspense fallback={<ResultsSkeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
