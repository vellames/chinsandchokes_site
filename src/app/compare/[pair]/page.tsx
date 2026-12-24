import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { Suspense } from 'react';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ResultBadge } from '@/components/atoms/result-badge/result-badge';
import { EloLines } from '@/components/molecules/elo-lines/elo-lines';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import { PhotoCredits } from '@/components/molecules/photo-credits/photo-credits';
import { LatestFights } from '@/components/organisms/latest-fights/latest-fights';
import { MatchupHeader } from '@/components/organisms/matchup-header/matchup-header';
import { ShareBar } from '@/components/organisms/share-bar/share-bar';
import { SideBySide } from '@/components/organisms/side-by-side/side-by-side';
import {
  career,
  type FighterProfile,
  type Gap,
  getFighter,
  getRankings,
  type Matchup,
  matchups,
  story,
  widestGaps,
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
  const { chance, meetings, shared } = matchup;
  const short = story.names({ a, b });
  const gaps = widestGaps(a, b, short);
  const careers = matchup.comparable && hasCareer(a) && hasCareer(b);
  const parts = [
    { id: 'tape', label: 'Tale of the tape' },
    ...(meetings.length > 0 ? [{ id: 'meetings', label: 'They already met' }] : []),
    ...(shared.length > 0 ? [{ id: 'shared', label: 'Opponents in common' }] : []),
    { id: 'latest', label: 'Latest fights' },
    ...(careers ? [{ id: 'careers', label: 'Elo over the years' }] : []),
  ];
  return (
    <article>
      <MatchupHeader a={a} b={b} matchup={matchup}>
        <nav aria-label="On this page" className="flex flex-wrap justify-center gap-2">
          {parts.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="chip">
              {label}
            </a>
          ))}
        </nav>
        <div className="mt-4 flex justify-center">
          <ShareBar
            url={new URL(address, siteUrl()).toString()}
            title={`${a.name} vs. ${b.name}${chance ? ': who wins?' : ', side by side'}`}
          />
        </div>
      </MatchupHeader>
      <Gaps gaps={gaps} />
      <SideBySide a={a} b={b} comparable={matchup.comparable} />
      {meetings.length > 0 && (
        <section id="meetings" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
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
      <Shared a={a} b={b} shared={shared} />
      <LatestFights fighters={[a, b]} />
      {careers && <Careers a={a} b={b} favorite={chance && chance.b > chance.a ? 'b' : 'a'} />}
      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="max-w-3xl border-t border-line pt-6 text-sm leading-relaxed text-muted">
          {chance && (
            <p>
              The chance comes only from our Elo: who beat whom, and how. It knows nothing about
              styles, injuries, age or short notice. In a test on fights since 2021, favorites we
              gave 60% to 70% won 66% of the time. It is not betting advice.
            </p>
          )}
          <PhotoCredits fighters={[a, b]} className={chance ? 'mt-2' : ''} />
        </div>
      </div>
    </article>
  );
}

const hasCareer = (fighter: FighterProfile) => career.eloPoints(fighter.fights).length > 1;

/** What sets the two apart, before the whole tape: one number and one sentence each. */
function Gaps({ gaps }: { gaps: readonly Gap[] }) {
  if (gaps.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
      <h2 className="title">Where they differ most</h2>
      <p className="mt-2 text-muted">The widest gaps between them, from the numbers below.</p>
      <ul className="mt-7 grid gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {gaps.map(({ topic, figure, text }) => (
          <li key={topic} className="border-t-[3px] border-ink pt-3.5">
            <p className="kicker text-sm text-muted">{topic}</p>
            <p className="figure mt-2 text-[2.75rem]">{figure}</p>
            <p className="mt-2.5 text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The favorite gets the stronger line. Each line ends with the name and the Elo of its fighter. */
function Careers({
  a,
  b,
  favorite,
}: {
  a: FighterProfile;
  b: FighterProfile;
  favorite: 'a' | 'b';
}) {
  const short = story.names({ a, b });
  const lines = [
    { fighter: a, corner: 'a' as const },
    { fighter: b, corner: 'b' as const },
  ].map(({ fighter, corner }) => ({
    fighter,
    name: short[corner],
    points: career.eloPoints(fighter.fights),
    ...(corner === favorite
      ? { tone: 'main' as const, dot: 'bg-ink' }
      : { tone: 'second' as const, dot: 'bg-edge' }),
  }));
  return (
    <section id="careers" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
      <h2 className="title">Two careers in our Elo</h2>
      <p className="mt-2 mb-8 text-muted">Our Elo right after each fight.</p>
      <ul className="-mt-4 mb-8 flex flex-wrap gap-x-7 gap-y-1 sm:sr-only">
        {lines.map(({ fighter, dot }) => (
          <li key={fighter.slug} className="flex items-center gap-2.5">
            <span className={`h-1 w-6 ${dot}`} aria-hidden="true" /> {fighter.name}
          </li>
        ))}
      </ul>
      <EloLines
        label={`Elo of ${a.name} and ${b.name} after each fight`}
        lines={lines.map(({ fighter, name, tone, points }) => ({
          key: fighter.slug,
          name,
          tone,
          points,
        }))}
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
    <section id="shared" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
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
