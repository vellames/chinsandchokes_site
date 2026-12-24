import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/atoms/json-ld/json-ld';
import { ShareBar } from '@/components/organisms/share-bar/share-bar';
import { formatDay } from '@/lib/dates';
import { paths, site, siteUrl } from '@/lib/site';

// Every number on this page is logged with its source in referee_model/docs/pagina_juiz.md.
const TITLE = 'How our AI judge scores a round';
const DEK =
  'It reads the stats of a round and says who the judges would give it to. It learned that from 29,361 real scores.';
const UPDATED = '2026-12-22';

export const metadata: Metadata = {
  title: TITLE,
  description:
    "What our AI judge looks at, how we trained it, how often it agrees with the official UFC judges, and what it can't see.",
  alternates: { canonical: paths.judge() },
  openGraph: { type: 'article', title: TITLE, description: DEK },
};

const AGREEMENT = [
  { who: 'Another official judge', share: 86.4 },
  { who: 'Our AI judge', share: 83.1 },
  { who: 'Giving the round to whoever landed more significant strikes', share: 72.2 },
];

const EXAMPLE = paths.fight('ufc-333-volkanovski-vs-evloev', 'petr-yan-vs-merab-dvalishvili');

export default function JudgePage() {
  const url = new URL(paths.judge(), siteUrl()).toString();
  return (
    <article className="mx-auto max-w-3xl px-4 pt-12 sm:px-6 sm:pt-16">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: TITLE,
          description: DEK,
          dateModified: UPDATED,
          url,
          author: { '@type': 'Organization', name: site.name },
          publisher: { '@type': 'Organization', name: site.name },
        }}
      />
      <header>
        <h1 className="headline text-4xl sm:text-6xl">{TITLE}</h1>
        <p className="mt-5 text-xl leading-relaxed text-muted">{DEK}</p>
        <p className="mt-4 text-sm text-muted">Updated {formatDay(UPDATED)}</p>
      </header>

      <div className="prose-cc mt-10">
        <p>
          A judge at cageside watches a round and picks a winner. Our AI judge never sees the fight.
          It gets the numbers of the round, compares the two fighters, and answers one question: who
          would the judges give this to, and how sure can we be?
        </p>

        <h2>What it looks at</h2>
        <p>For each fighter, in each round, it reads:</p>
        <ul>
          <li>
            Strikes landed and missed, split by head, body and leg, and by distance, clinch and
            ground
          </li>
          <li>Knockdowns</li>
          <li>Takedowns landed and tried</li>
          <li>Submission attempts and reversals</li>
          <li>Control time: how long one fighter held the other down or against the fence</li>
        </ul>
        <p>
          Striking matters most. When we hid strikes and knockdowns from it in a test, it agreed
          with the judges far less often, by almost 14 points out of 100. Hiding control time cost
          less than 2.
        </p>
        <p>
          It doesn&apos;t know the names, the odds, the crowd or who won the round before. Swap the
          two fighters and the answer flips exactly.
        </p>

        <h2>How we trained it</h2>
        <p>
          We showed it 9,883 rounds from 3,129 UFC fights that went to the scorecards, from February
          2013 to June 2026. Next to each round were the scores the official judges gave, 29,361 in
          all. It learned which numbers tend to win a round, and how much each one counts.
        </p>
        <p>
          Recent rounds count more, because judging changes: a round loses half its weight every
          eight years. Inside, it&apos;s three models that score the round separately, and we use
          their average.
        </p>
        <p>
          When the judges disagreed on a round, it learned that too. That&apos;s why it can say a
          round was close instead of just naming a winner.
        </p>

        <h2>How often it agrees with the judges</h2>
        <p>
          We tested it on fights it had never seen: 112 UFC decisions from July to December 2026.
          This is how often each one picked the same round winner as an official judge.
        </p>
      </div>

      <dl className="card mt-6 space-y-5 p-5">
        {AGREEMENT.map(({ who, share }) => (
          <div key={who}>
            <div className="flex items-baseline justify-between gap-6">
              <dt className={who === 'Our AI judge' ? 'font-semibold' : ''}>{who}</dt>
              <dd className="font-bold tabular-nums">{share}%</dd>
            </div>
            <div className="mt-2 h-2 rounded-full bg-fill" aria-hidden="true">
              <div
                className={`h-full rounded-full ${who === 'Our AI judge' ? 'bg-ink' : 'bg-edge'}`}
                style={{ width: `${share}%` }}
              />
            </div>
          </div>
        ))}
      </dl>

      <div className="prose-cc mt-8">
        <p>
          So it&apos;s close to how often two human judges agree with each other, but still below
          it. With 112 fights, the true number could be anywhere from about 80% to 86%.
        </p>
        <p>
          On <Link href={paths.fights()}>the page with every fight</Link> the agreement looks
          higher. Most of those fights were in its training, so it had already seen the answers. The
          test above is the fair one.
        </p>
        <p>
          The humans have numbers too. See how often{' '}
          <Link href={paths.judges()}>each official judge</Link> agrees with the other two, and with
          our AI judge.
        </p>

        <h2>What the percentage means</h2>
        <p>
          Take <Link href={EXAMPLE}>round 3 of Petr Yan vs. Merab Dvalishvili</Link> at UFC 333.
          Dvalishvili landed 31 significant strikes to Yan&apos;s 24, but went 0 for 13 on
          takedowns. Our AI judge gave Dvalishvili the round and was only 57% sure. All three judges
          gave it to Yan, and that round decided the fight.
        </p>
        <p>
          A number near 50% means the stats don&apos;t settle it. That&apos;s where the judges
          split, and where it misses most. We checked this on 441 decisions with an earlier version
          that scores almost every round the same way. When all three judges agreed on a round, it
          matched them 91% of the time. When they split two to one, it sided with the two only 65%
          of the time.
        </p>

        <h2>What it can&apos;t see</h2>
        <ul>
          <li>
            <strong>Damage.</strong> The{' '}
            <a href="https://www.abcboxing.com/wp-content/uploads/2020/02/unified-rules-mma-2019.pdf">
              Unified Rules
            </a>{' '}
            tell judges to look first at the impact of the striking and grappling. A jab and a punch
            that wobbles someone are both one strike in the stats.
          </li>
          <li>
            <strong>When it happened.</strong> It gets the totals of the round, not the order. A
            late flurry counts the same as an early one.
          </li>
          <li>
            <strong>10-8 rounds.</strong> They&apos;re rare, and it&apos;s bad at them. In the same
            test with the earlier version, only about half of the 10-8s it called matched a
            judge&apos;s.
          </li>
          <li>
            <strong>Who deserved it.</strong> It learned from real judges, so it copies their
            mistakes too. When it disagrees with a scorecard, that isn&apos;t proof the judges got
            it wrong.
          </li>
        </ul>

        <h2>Which fights it scores</h2>
        <p>
          Only full five-minute rounds with complete stats, from UFC 28 in November 2000 on. That
          was the UFC&apos;s first event under the Unified Rules. If the referee took a point away,
          we take it off its card too. None of this is an official scorecard.
        </p>

        <h2>Try it on the next close round</h2>
        <p>
          Before the scores are read, ask what the stats would miss. Who got hurt? Who landed the
          shots that changed the round? If your answer isn&apos;t the fighter with more strikes,
          that&apos;s a round where our AI judge can get it wrong.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <ShareBar url={url} title={TITLE} />
      </div>
      <p className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-muted">
        Training data:{' '}
        <a href="https://github.com/nlbair/ufc-data" className="underline underline-offset-2">
          nlbair/ufc-data
        </a>{' '}
        by N. Bair,{' '}
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          className="underline underline-offset-2"
        >
          CC BY 4.0
        </a>
        , built from UFCStats and MMA Decisions.
      </p>
    </article>
  );
}
