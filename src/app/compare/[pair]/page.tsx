import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { Suspense } from 'react';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ResultBadge } from '@/components/atoms/result-badge/result-badge';
import { EloLines } from '@/components/molecules/elo-lines/elo-lines';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import { ShareBar } from '@/components/organisms/share-bar/share-bar';
import { SideBySide } from '@/components/organisms/side-by-side/side-by-side';
import {
  career,
  type FighterProfile,
  getFighter,
  getRankings,
  type Matchup,
  matchups,
  story,
} from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths, siteUrl } from '@/lib/site';

type Props = PageProps<'/compare/[pair]'>;

export async function generateStaticParams() {
  // Prerender our top two of each division; any other pair renders on its first visit.
  const rankings = await getRankings();
  const pairs = (rankings?.divisions ?? []).flatMap(({ fighters: [a, b] }) =>
    a && b ? [{ pair: matchups.pairSlug(a.fighter.slug, b.fighter.slug) }] : [],
  );
  return pairs.length > 0 ? pairs : [{ pair: 'none' }];
}

async function load(pair: string) {
  const slugs = matchups.parsePair(pair);
  if (!slugs) return null;
  const [a, b] = await Promise.all([getFighter(slugs[0]), getFighter(slugs[1])]);
  return a && b ? { a, b } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pair = await load((await params).pair);
  if (!pair) return {};
  const { a, b } = pair;
  return {
    title: `${a.name} vs. ${b.name}: ${matchups.matchup(a, b).chance ? 'who our Elo favors' : 'side by side'}`,
    description: `${a.name} and ${b.name} side by side: Elo, record, reach, strikes, takedowns and the opponents they share.`,
    alternates: { canonical: paths.matchup(matchups.pairSlug(a.slug, b.slug)) },
  };
}

async function MatchupView({ params }: Pick<Props, 'params'>) {
  const { pair } = await params;
  const loaded = await load(pair);
  if (!loaded) notFound();
  const { a, b } = loaded;
  const address = paths.matchup(matchups.pairSlug(a.slug, b.slug));
  if (address !== paths.matchup(pair)) permanentRedirect(address);
  const matchup = matchups.matchup(a, b);
  const { chance, caveats, meetings } = matchup;
  const short = story.names({ a, b });
  return (
    <article>
      <header className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12">
        <p>
          <Link href={paths.compare()} className="inline-flex min-h-11 items-center link">
            Compare two others
          </Link>
        </p>
        <h1 className="headline mt-2 text-4xl text-balance sm:text-6xl">
          {a.name} <span className="text-muted">vs.</span> {b.name}
        </h1>
        {chance && (
          <Chance a={a} b={b} chance={chance} headline={matchups.matchupHeadline(chance, short)} />
        )}
        {caveats.length > 0 && <p className="mt-5 max-w-3xl text-muted">{caveats.join(' ')}</p>}
        <div className="mt-6">
          <ShareBar
            url={new URL(address, siteUrl()).toString()}
            title={`${a.name} vs. ${b.name}${chance ? ': who wins?' : ', side by side'}`}
          />
        </div>
      </header>
      <SideBySide a={a} b={b} comparable={matchup.comparable} />
      {matchup.comparable && (
        <Careers a={a} b={b} favorite={chance && chance.b > chance.a ? 'b' : 'a'} />
      )}
      {meetings.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
          <h2 className="title">
            {meetings.length === 1
              ? 'They already met'
              : `They already met ${meetings.length} times`}
          </h2>
          <ul className="card mt-5">
            {meetings.map((fight) => (
              <li key={fight.id} className="-mb-px border-b border-line">
                <Link
                  href={paths.fight(fight.event.slug, fight.slug)}
                  className="group block px-4 py-3 -outline-offset-2 hover:bg-fill"
                >
                  <span className="block font-semibold group-hover:underline">
                    {story.resultLine(fight)}
                  </span>
                  <span className="text-muted">
                    {fight.event.name}, {formatDay(fight.event.date)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Shared a={a} b={b} shared={matchup.shared} />
      {chance && (
        <p className="mx-auto max-w-6xl px-4 pt-14 text-sm leading-relaxed text-muted sm:px-6">
          <span className="block max-w-3xl border-t border-line pt-6">
            The chance comes only from our Elo: who beat whom, and how. It knows nothing about
            styles, injuries, age or short notice. In a test on fights since 2021, favorites we gave
            60% to 70% won 66% of the time.
          </span>
        </p>
      )}
    </article>
  );
}

function Chance({
  a,
  b,
  chance,
  headline,
}: {
  a: FighterProfile;
  b: FighterProfile;
  chance: NonNullable<Matchup['chance']>;
  headline: string;
}) {
  const first = chance.a >= chance.b;
  return (
    <div className="mt-9">
      <h2 className="title">{headline}</h2>
      <div className="mt-4 flex items-end justify-between gap-6">
        <p className={`text-5xl font-bold tabular-nums ${first ? '' : 'text-muted'}`}>
          {chance.a}%
        </p>
        <p className={`text-right text-5xl font-bold tabular-nums ${first ? 'text-muted' : ''}`}>
          {chance.b}%
        </p>
      </div>
      <div className="mt-4 flex h-4 gap-1" aria-hidden="true">
        <span
          className={`rounded-l-md ${first ? 'bg-ink' : 'bg-edge'}`}
          style={{ width: `${chance.a}%` }}
        />
        <span
          className={`rounded-r-md ${first ? 'bg-edge' : 'bg-ink'}`}
          style={{ width: `${chance.b}%` }}
        />
      </div>
      <div className="mt-2 flex justify-between gap-6 text-sm text-muted">
        <span>chance for {a.name}</span>
        <span className="text-right">chance for {b.name}</span>
      </div>
    </div>
  );
}

/** The favorite keeps the strong color of the chance bar. */
function Careers({
  a,
  b,
  favorite,
}: {
  a: FighterProfile;
  b: FighterProfile;
  favorite: 'a' | 'b';
}) {
  const lines = [
    { fighter: a, corner: 'a' },
    { fighter: b, corner: 'b' },
  ].map(({ fighter, corner }) => ({
    fighter,
    points: career.eloPoints(fighter.fights),
    ...(corner === favorite
      ? { tone: 'main' as const, dot: 'bg-ink' }
      : { tone: 'second' as const, dot: 'bg-edge' }),
  }));
  if (lines.some((l) => l.points.length < 2)) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
      <h2 className="title">Two careers in our Elo</h2>
      <ul className="mt-3 mb-8 flex flex-wrap gap-x-7 gap-y-1">
        {lines.map(({ fighter, dot }) => (
          <li key={fighter.slug} className="flex items-center gap-2.5">
            <span className={`h-1 w-6 ${dot}`} aria-hidden="true" /> {fighter.name}
          </li>
        ))}
      </ul>
      <EloLines
        label={`Elo of ${a.name} and ${b.name} after each fight`}
        lines={lines.map(({ fighter, tone, points }) => ({ key: fighter.slug, tone, points }))}
      />
    </section>
  );
}

function Shared({
  a,
  b,
  shared,
}: {
  a: FighterProfile;
  b: FighterProfile;
  shared: Matchup['shared'];
}) {
  if (shared.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
      <h2 className="title">
        {shared.length === 1 ? 'One opponent in common' : `${shared.length} opponents in common`}
      </h2>
      <table className="mt-5 w-full table-fixed">
        <thead>
          <tr className="border-b border-line text-left text-sm text-muted">
            <th scope="col" className="py-2 pr-3 font-medium">
              Against
            </th>
            <th scope="col" className="py-2 pr-3 font-medium">
              {a.name}
            </th>
            <th scope="col" className="py-2 font-normal">
              {b.name}
            </th>
          </tr>
        </thead>
        <tbody>
          {shared.map(({ opponent, results }) => (
            <tr key={opponent.slug} className="border-b border-line">
              <th scope="row" className="py-3.5 pr-3 text-left">
                <Link
                  href={paths.fighter(opponent.slug)}
                  className="flex items-center gap-3 font-semibold hover:underline"
                >
                  <FighterThumb fighter={opponent} className="hidden sm:grid" />
                  {opponent.name}
                </Link>
              </th>
              {(['a', 'b'] as const).map((corner) => (
                <td key={corner} className="py-3.5 pr-3">
                  <span className="flex flex-wrap gap-1.5">
                    {results[corner].map((result, i) => (
                      <ResultBadge key={i} result={result} />
                    ))}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function MatchupPage({ params }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <MatchupView params={params} />
    </Suspense>
  );
}
