import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Link } from '@/components/atoms/link/link';
import { FightThumbs } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ShareFacts, shareText } from '@/components/molecules/share-facts/share-facts';
import { JudgeSkeleton } from '@/components/templates/record-skeleton/record-skeleton';
import { getJudge, getJudges, judges, scoring, type SplitCard, story } from '@/modules/fights';
import { rich } from '@/i18n/rich';
import { getLocale, getT, useLocale, useT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

type Props = PageProps<'/[locale]/judges/[slug]'>;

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
  const t = (await getT()).judges.judge;
  const locale = await getLocale();
  return {
    title: t.metaTitle(judge.name),
    description: t.metaDescription(
      judge.name,
      fights,
      shareText(peers, locale),
      shareText(ai, locale),
    ),
    alternates: await pageAlternates(paths.officialJudge(judge.slug)),
  };
}

async function View({ params }: Pick<Props, 'params'>) {
  const view = await load(params);
  if (!view) notFound();
  const { tally, field, split } = view;
  const { judge, fights, rounds, first, last } = tally;
  const t = (await getT()).judges.judge;
  const locale = await getLocale();
  const sides = { winner: 0, loser: 0, draw: 0 };
  for (const { fight, card } of split) {
    if (fight.winner) sides[judges.side(fight.winner, card)] += 1;
  }
  return (
    <div className="mx-auto max-w-4xl px-4 pt-12 sm:px-6">
      <Link href={paths.judges()} className="link">
        {t.all}
      </Link>
      <h1 className="headline mt-4 text-5xl sm:text-7xl">{judge.name}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        {t.intro(fights, rounds, first.slice(0, 4), last.slice(0, 4))}
      </p>
      <section className="mt-10">
        <ShareFacts
          label={t.numbers(judge.name)}
          facts={(['peers', 'ai', 'alone'] as const).map((kind) => ({
            share: tally[kind],
            text: t.facts[kind],
            note: t.allJudges(shareText(field[kind], locale)),
          }))}
        />
        <p className="mt-4 max-w-2xl text-sm text-muted">
          {rich(fights < FEW_FIGHTS ? t.caveat.few : t.caveat.enough, {
            link: (words) => (
              <Link href={paths.judge()} className="link">
                {words}
              </Link>
            ),
          })}
        </p>
      </section>
      <section className="mt-14">
        <h2 className="title">{t.split.title}</h2>
        {split.length === 0 ? (
          <p className="mt-2 text-muted">{t.split.none}</p>
        ) : (
          <>
            <p className="mt-2 mb-5 max-w-2xl text-muted">{t.split.text}</p>
            <p className="mb-5 font-semibold">{t.split.summary(split.length, sides)}</p>
            <ol aria-label={t.split.label} className="card">
              {split.slice(0, SHOWN).map((entry) => (
                <SplitRow key={entry.fight.id} {...entry} />
              ))}
            </ol>
            {split.length > SHOWN && (
              <p className="mt-4 text-sm text-muted">{t.split.recent(SHOWN)}</p>
            )}
          </>
        )}
      </section>
    </div>
  );
}

function SplitRow({ fight, card }: SplitCard) {
  const t = useT().judges.judge.split;
  const locale = useLocale();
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
            {t.beat(fight.fighters[winner].name, fight.fighters[loser].name)}
          </span>
          <span className="block text-sm text-muted">
            {t.where(
              story.howItEnded(fight, locale),
              fight.event.name,
              formatDay(fight.event.date, locale),
            )}
          </span>
        </span>
        <span className="text-right">
          <span className={`block tabular-nums ${side === 'winner' ? 'font-bold' : ''}`}>
            {high}–{low}
            {ahead && ` ${fight.fighters[ahead].shortName}`}
          </span>
          <span className="block text-sm text-muted">{t.side[side]}</span>
        </span>
      </Link>
    </li>
  );
}

export default function JudgePage({ params }: Props) {
  return (
    <Suspense fallback={<JudgeSkeleton />}>
      <View params={params} />
    </Suspense>
  );
}
