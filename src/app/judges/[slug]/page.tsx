import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { FightThumbs } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ShareFacts, shareText } from '@/components/molecules/share-facts/share-facts';
import { ListingSkeleton } from '@/components/templates/listing-skeleton/listing-skeleton';
import { getJudge, getJudges, judges, scoring, type SplitCard, story } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

type Props = PageProps<'/judges/[slug]'>;

const PRERENDERED = 5;
/** Under this, a percentage moves several points with one round. */
const FEW_FIGHTS = 50;
const SHOWN = 30;

export async function generateStaticParams() {
  // The busiest judges are prerendered; every other page renders on its first visit and is then cached.
  const { judges: list } = await getJudges();
  return list.length > 0
    ? list.slice(0, PRERENDERED).map(({ judge }) => ({ slug: judge.slug }))
    : [{ slug: 'none' }];
}

const load = async (params: Props['params']) => getJudge((await params).slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const view = await load(params);
  if (!view) return {};
  const { judge, fights, peers, ai } = view.tally;
  return {
    title: `${judge.name}: UFC judge by the numbers`,
    description: `${judge.name} scored ${fights} UFC ${fights === 1 ? 'fight' : 'fights'}. Same round winner as another official judge ${shareText(peers)} of the time, and as our AI judge ${shareText(ai)}.`,
    alternates: { canonical: paths.officialJudge(judge.slug) },
  };
}

async function View({ params }: Pick<Props, 'params'>) {
  const view = await load(params);
  if (!view) notFound();
  const { tally, field, split } = view;
  const { judge, fights, rounds, first, last } = tally;
  const sides = { winner: 0, loser: 0, draw: 0 };
  for (const { fight, card } of split) {
    if (fight.winner) sides[judges.side(fight.winner, card)] += 1;
  }
  const had = [
    sides.winner > 0 && `the winner ahead in ${sides.winner}`,
    sides.loser > 0 && `the loser in ${sides.loser}`,
    sides.draw > 0 && `a draw in ${sides.draw}`,
  ].filter((part) => part !== false);
  return (
    <div className="mx-auto max-w-4xl px-4 pt-12 sm:px-6">
      <Link href={paths.judges()} className="link">
        All judges
      </Link>
      <h1 className="headline mt-4 text-5xl sm:text-7xl">{judge.name}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        Official judge on {fights.toLocaleString('en-US')} UFC {fights === 1 ? 'fight' : 'fights'}{' '}
        that went to the cards, {rounds.toLocaleString('en-US')} rounds in all,{' '}
        {first.slice(0, 4) === last.slice(0, 4)
          ? `in ${first.slice(0, 4)}`
          : `from ${first.slice(0, 4)} to ${last.slice(0, 4)}`}
        .
      </p>
      <section className="mt-10">
        <ShareFacts
          label={`The numbers of ${judge.name}`}
          facts={[
            {
              share: tally.peers,
              text: 'of the time, the same round winner as another official judge',
              note: `All judges: ${shareText(field.peers)}`,
            },
            {
              share: tally.ai,
              text: 'of the time, the same round winner as our AI judge',
              note: `All judges: ${shareText(field.ai)}`,
            },
            {
              share: tally.alone,
              text: 'of the time, alone against the other two judges',
              note: `All judges: ${shareText(field.alone)}`,
            },
          ]}
        />
        <p className="mt-4 max-w-2xl text-sm text-muted">
          {fights < FEW_FIGHTS
            ? 'With so few fights, these numbers swing by luck: one round moves them by several points.'
            : "Agreeing with the others isn't the same as being right, and a judge who gets more close fights will disagree more."}{' '}
          <Link href={paths.judge()} className="link">
            How our AI judge works
          </Link>
        </p>
      </section>
      <section className="mt-14">
        <h2 className="title">When the cards split</h2>
        {split.length === 0 ? (
          <p className="mt-2 text-muted">
            No split or majority decision on the cards we have from this judge.
          </p>
        ) : (
          <>
            <p className="mt-2 mb-5 max-w-2xl text-muted">
              Split and majority decisions, where the three cards didn&apos;t name the same winner.
            </p>
            <p className="mb-5 font-semibold">
              {split.length} {split.length === 1 ? 'fight' : 'fights'}. Had {list(had)}.
            </p>
            <ol aria-label="Split cards" className="card">
              {split.slice(0, SHOWN).map((entry) => (
                <SplitRow key={entry.fight.id} {...entry} />
              ))}
            </ol>
            {split.length > SHOWN && (
              <p className="mt-4 text-sm text-muted">The {SHOWN} most recent.</p>
            )}
          </>
        )}
      </section>
    </div>
  );
}

const SIDE = { winner: 'Had the winner', loser: 'Had the loser', draw: 'Had a draw' };

function SplitRow({ fight, card }: SplitCard) {
  const { winner } = fight;
  if (!winner) return null;
  const loser = scoring.other(winner);
  const ahead = scoring.leader(card);
  const high = Math.max(card.a, card.b);
  const low = Math.min(card.a, card.b);
  const side = judges.side(winner, card);
  return (
    <li className="-mb-px border-b border-line">
      <Link
        href={paths.fight(fight.event.slug, fight.slug)}
        className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-3 px-4 py-3.5 -outline-offset-2 hover:bg-fill"
      >
        <FightThumbs fighters={[fight.fighters[winner], fight.fighters[loser]]} />
        <span className="min-w-0">
          <span className="block font-semibold group-hover:underline">
            {fight.fighters[winner].name} beat {fight.fighters[loser].name}
          </span>
          <span className="block text-sm text-muted">
            {story.howItEnded(fight)}. {fight.event.name}, {formatDay(fight.event.date)}
          </span>
        </span>
        <span className="text-right">
          <span className={`block tabular-nums ${side === 'winner' ? 'font-bold' : ''}`}>
            {high}–{low}
            {ahead && ` ${fight.fighters[ahead].shortName}`}
          </span>
          <span className="block text-sm text-muted">{SIDE[side]}</span>
        </span>
      </Link>
    </li>
  );
}

/** "a", "a and b", "a, b and c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`;

export default function JudgePage({ params }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <View params={params} />
    </Suspense>
  );
}
