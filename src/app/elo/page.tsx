import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/atoms/json-ld/json-ld';
import { EloExample } from '@/components/molecules/elo-example/elo-example';
import { ShareBar } from '@/components/organisms/share-bar/share-bar';
import { rating } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths, site, siteUrl } from '@/lib/site';

// Every number on this page is logged with its source in referee_model/docs/pagina_elo.md. The Elo before and after a
// fight uses only the fights up to that night, so it stays the same until the method changes (today: ranking v4).
const TITLE = 'How our Elo works';
const DEK =
  'One number per fighter, built only from results: who beat whom, and how. Here is what moves it, with real fights.';
const UPDATED = '2026-12-24';

export const metadata: Metadata = {
  title: TITLE,
  description:
    'How we rate every UFC fighter: what a win is worth, why an upset counts more, what time away does and what the number misses, with real UFC fights as examples.',
  alternates: { canonical: paths.elo() },
  openGraph: { type: 'article', title: TITLE, description: DEK },
};

const GAPS = [50, 100, 200, 300, 450, 900];

/** Out of 100, the most a result can count. */
const WEIGHTS = [
  { how: 'Finish by the fighter who was clearly winning', weight: 100 },
  { how: 'A typical finish', weight: 76 },
  { how: 'Finish in an even fight', weight: 50 },
  { how: 'Comeback finish, when the winner was clearly behind', weight: 25 },
  { how: 'Decision, every round on every card (30-27)', weight: 79 },
  { how: 'Decision, one round apart on every card (29-28)', weight: 26 },
  { how: 'Split decision', weight: 8 },
  { how: 'Draw', weight: 5 },
];

const percent = (chance: number) => `${Math.round(chance * 100)}%`;

export default function EloPage() {
  const url = new URL(paths.elo(), siteUrl()).toString();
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
        <h1 className="headline text-5xl sm:text-7xl">{TITLE}</h1>
        <p className="mt-5 text-xl leading-relaxed text-muted">{DEK}</p>
        <p className="mt-4 text-sm text-muted">Updated {formatDay(UPDATED)}</p>
      </header>

      <div className="prose-cc mt-10">
        <h2>The short version</h2>
        <p>
          Elo is a rating system from chess. Every fighter has a number. Win and it goes up, lose
          and it goes down. Beat someone strong and it goes up a lot. Beat someone you were supposed
          to beat and it barely moves.
        </p>
        <p>
          Everyone starts at 1500 in their first fight here. Nobody votes, and no fighter gets a
          bonus for a belt, a name or a highlight. The number only knows who fought whom, who won,
          and how.
        </p>
        <ul>
          <li>An upset moves the number more than a win everyone expected.</li>
          <li>A finish by the fighter who was winning counts more than a close decision.</li>
          <li>Win clearly and you stay ahead of the fighter you beat.</li>
          <li>Old fights are read again every time a new one comes in.</li>
          <li>Time away makes a number easier to move, up to a point.</li>
        </ul>
        <p>The rest of this page takes those one at a time.</p>

        <h2>What a gap in points means</h2>
        <p>
          The number alone says little. What matters is the gap between two fighters: the bigger it
          is, the more often the higher one should win.
        </p>
      </div>

      <table
        aria-label="Chance of winning by gap in Elo"
        className="card mt-6 w-full text-left text-base"
      >
        <thead>
          <tr className="kicker text-muted">
            <th scope="col" className="px-5 py-3 font-semibold">
              Gap
            </th>
            <th scope="col" className="px-5 py-3 text-right font-semibold">
              Chance for the higher fighter
            </th>
          </tr>
        </thead>
        <tbody>
          {GAPS.map((gap) => (
            <tr key={gap} className="border-t border-line">
              <th scope="row" className="px-5 py-3 font-normal">
                {gap} points
              </th>
              <td className="num px-5 py-3 text-right">{percent(rating.winChance(gap, 0))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="prose-cc mt-8">
        <p>
          So 50 points apart is close to a coin flip. Don&apos;t read much into who is No. 3 and who
          is No. 4 when their numbers almost touch.
        </p>
        <p>
          In chess, 400 points mean the favorite wins ten games for every loss. In MMA, favorites
          that big win far less often: one punch ends a fight. We measured it on UFC fights from
          2012 to 2020, and it takes 900 points here to get ten wins per loss. That held on the
          fights since.
        </p>
        <p>
          It says who our Elo favors, not who will win, and it&apos;s no betting advice.{' '}
          <Link href={paths.numbers()}>How often our Elo gets it right</Link> is checked in the
          open, year by year.
        </p>

        <h2>A surprise moves the number more</h2>
        <p>
          Before each fight, the two numbers already say who should win. The result is compared with
          that. A favorite who wins did what was expected and gains little. An underdog who wins
          proved the numbers wrong, and they move a lot.
        </p>
      </div>

      <div className="mt-6 space-y-6">
        <EloExample
          title="Matt Serra vs. Georges St-Pierre"
          href={paths.fight('ufc-69-shootout', 'matt-serra-vs-georges-st-pierre')}
          date="2007-04-07"
          result="Serra by knockout, round 1"
          sides={[
            { name: 'Matt Serra', before: 1643, after: 2063 },
            { name: 'Georges St-Pierre', before: 2280, after: 2028 },
          ]}
        >
          Our Elo gave Serra a 16% chance. He stopped the champion in the first round, and one night
          was worth 420 points.
        </EloExample>
        <EloExample
          title="Jon Jones vs. Dominick Reyes"
          href={paths.fight('ufc-247-jones-vs-reyes', 'jon-jones-vs-dominick-reyes')}
          date="2020-02-08"
          result="Jones by unanimous decision"
          sides={[
            { name: 'Jon Jones', before: 2688, after: 2699 },
            { name: 'Dominick Reyes', before: 2097, after: 2090 },
          ]}
        >
          Jones was almost 600 points ahead and won a close decision. A title defense, and it was
          worth 11 points.
        </EloExample>
      </div>

      <div className="prose-cc mt-8">
        <h2>How you win matters</h2>
        <p>
          Not every win says the same thing about a fighter. So each result has a weight. Here is
          how much each kind counts, out of 100.
        </p>
      </div>

      <dl className="card mt-6 space-y-5 p-5">
        {WEIGHTS.map(({ how, weight }) => (
          <div key={how}>
            <div className="flex items-baseline justify-between gap-6">
              <dt className={weight === 100 ? 'font-semibold' : ''}>{how}</dt>
              <dd className="font-bold tabular-nums">{weight}</dd>
            </div>
            <div className="mt-2 h-2 bg-fill" aria-hidden="true">
              <div
                className={`h-full ${weight === 100 ? 'bg-lime' : 'bg-ink'}`}
                style={{ width: `${weight}%` }}
              />
            </div>
          </div>
        ))}
      </dl>

      <div className="prose-cc mt-8">
        <p>
          <strong>Decisions.</strong> We read the three scorecards. The wider the judges had it, the
          more the win counts. In a split decision the judges themselves disagreed, so it barely
          moves the number. A no contest doesn&apos;t count at all.
        </p>
        <p>
          <strong>Finishes.</strong> A knockout or a submission counts by who was winning until
          then. To know that, a model trained on real scorecards reads the stats of each round, the
          same idea as <Link href={paths.judge()}>our AI judge</Link>. The finishing blow itself is
          left out: what we ask is who was ahead before it landed.
        </p>
        <p>
          Why count a comeback less? A fighter who was losing every round and found one shot showed
          less than a fighter who dominated and then finished. It also predicts better: when we
          tested it on later fights, counting finishes this way made the chances our Elo gives more
          accurate.
        </p>
        <p>The same two fighters, eight months apart, show the difference.</p>
      </div>

      <div className="mt-6 space-y-6">
        <EloExample
          title="Islam Makhachev vs. Alexander Volkanovski"
          href={paths.fight(
            'ufc-284-makhachev-vs-volkanovski',
            'islam-makhachev-vs-alexander-volkanovski',
          )}
          date="2023-02-11"
          result="Makhachev by unanimous decision"
          sides={[
            { name: 'Islam Makhachev', before: 2565, after: 2636 },
            { name: 'Alexander Volkanovski', before: 2597, after: 2531 },
          ]}
        >
          A close decision: two judges had it 48-47. It counted 26 out of 100.
        </EloExample>
        <EloExample
          title="Islam Makhachev vs. Alexander Volkanovski 2"
          href={paths.fight(
            'ufc-294-makhachev-vs-volkanovski-2',
            'islam-makhachev-vs-alexander-volkanovski',
          )}
          date="2023-10-21"
          result="Makhachev by knockout, round 1"
          sides={[
            { name: 'Islam Makhachev', before: 2671, after: 2789 },
            { name: 'Alexander Volkanovski', before: 2619, after: 2525 },
          ]}
        >
          A first-round knockout counted 89 out of 100. This time Makhachev was the favorite, and
          the win was still worth more than the first one.
        </EloExample>
        <EloExample
          title="Anderson Silva vs. Chael Sonnen"
          href={paths.fight('ufc-117-silva-vs-sonnen', 'anderson-silva-vs-chael-sonnen')}
          date="2010-08-07"
          result="Silva by submission, round 5"
          sides={[
            { name: 'Anderson Silva', before: 2441, after: 2444 },
            { name: 'Chael Sonnen', before: 2123, after: 2122 },
          ]}
        >
          Sonnen was winning every round, then got caught in a submission in the fifth. It counted 2
          out of 100. Silva kept the belt and gained 3 points.
        </EloExample>
      </div>

      <div className="prose-cc mt-8">
        <h2>A clear win keeps you ahead</h2>
        <p>
          A ranking that puts a fighter under someone they just beat clearly looks wrong. So a clear
          win comes with a rule: the winner&apos;s number has to stay above the loser&apos;s.
        </p>
        <p>Clear means a unanimous decision, or a finish when you weren&apos;t behind.</p>
        <p>The rule ends when one of these happens:</p>
        <ul>
          <li>the winner loses a fight</li>
          <li>the two fight again</li>
          <li>one of them changes division</li>
          <li>two years pass</li>
        </ul>
        <p>
          A split decision, a majority decision and a comeback finish don&apos;t trigger it. They
          still count, by their normal weight.
        </p>
      </div>

      <div className="mt-6">
        <EloExample
          title="Petr Yan vs. Merab Dvalishvili 3"
          href={paths.fight('ufc-333-volkanovski-vs-evloev', 'petr-yan-vs-merab-dvalishvili')}
          date="2026-10-24"
          result="Yan by unanimous decision"
          sides={[
            { name: 'Petr Yan', before: 2529, after: 2576 },
            { name: 'Merab Dvalishvili', before: 2555, after: 2520 },
          ]}
        >
          The cards were close, so the win counted only 16 out of 100. But all three judges had Yan,
          and that makes it clear. He went in 26 points behind Dvalishvili and came out 56 ahead.
        </EloExample>
      </div>

      <div className="prose-cc mt-8">
        <h2>Old fights keep teaching us</h2>
        <p>
          Classic Elo updates after a fight and never looks back. Ours does look back. Every time
          new results come in, we rate every UFC fight in history again, all together.
        </p>
        <p>
          That&apos;s why a number can move between fights. If the fighter you beat goes on a run,
          your win was better than it looked, and your number goes up while you sit at home.
        </p>
      </div>

      <div className="mt-6">
        <EloExample
          title="Khabib Nurmagomedov, two years without a fight"
          result="April 2014 to April 2016"
          sides={[{ name: 'Khabib Nurmagomedov', before: 2173, after: 2357 }]}
        >
          Khabib beat Rafael dos Anjos in April 2014 and didn&apos;t fight for two years. In that
          time dos Anjos won five in a row and took the lightweight title. Each of those wins made
          Khabib&apos;s look better.
        </EloExample>
      </div>

      <div className="prose-cc mt-8">
        <p>
          On a fight&apos;s page, the Elo before and after is the number as it stood that night,
          using only the fights up to then. It never borrows from the future.
        </p>

        <h2>Time away</h2>
        <p>
          People change. A fighter who comes back after a long layoff may be better, worse or just
          older. So the longer the gap between two fights, the less the old number holds the new
          one, and the more the comeback fight can move it.
        </p>
        <p>
          That stops at three years. A fighter who was gone for nine is treated like one who was
          gone for three. Most long gaps in the UFC are careers somewhere else, which we don&apos;t
          see, not strangers coming in.
        </p>
      </div>

      <div className="mt-6">
        <EloExample
          title="Kyoji Horiguchi vs. Tagir Ulanbekov"
          href={paths.fight('ufc-qatar-tsarukyan-vs-hooker', 'tagir-ulanbekov-vs-kyoji-horiguchi')}
          date="2025-11-22"
          result="Horiguchi by submission, round 3"
          sides={[
            { name: 'Kyoji Horiguchi', before: 1965, after: 2175 },
            { name: 'Tagir Ulanbekov', before: 2029, after: 1900 },
          ]}
        >
          Horiguchi left the UFC in 2016 and came back nine years later. One win moved him 210
          points, more than twice a typical win. With no ceiling on the time away it would have been
          307.
        </EloExample>
      </div>

      <div className="prose-cc mt-8">
        <h2>Who gets ranked</h2>
        <p>Every fighter has a number. To be in a ranking, a fighter needs:</p>
        <ul>
          <li>three UFC fights</li>
          <li>a fight in the last 18 months</li>
          <li>not to have retired or left the UFC</li>
        </ul>
        <p>
          A fighter is ranked in the division of their last fight. Pound for pound is just the
          highest numbers across all divisions, men and women in separate lists.
        </p>
        <p>
          An active fighter shows today&apos;s number. Anyone else shows the number after their last
          UFC fight.
        </p>
        <p>
          Only fights in the UFC, on the Contender Series and on Road to UFC count. This is our own
          ranking, not the UFC&apos;s. We show the UFC&apos;s ranking next to ours only so you can
          compare. It never feeds our numbers.
        </p>

        <h2>What it can&apos;t see</h2>
        <ul>
          <li>
            <strong>Fights outside the UFC.</strong> A newcomer with a long career elsewhere starts
            at 1500 like everyone else, so they can start too low.
          </li>
          <li>
            <strong>Anything that isn&apos;t a result.</strong> Injuries, age, a bad weight cut, a
            fight taken on a week&apos;s notice: the number doesn&apos;t know.
          </li>
          <li>
            <strong>Styles.</strong> It has one number per fighter. It can&apos;t say a wrestler is
            a bad matchup for a certain striker.
          </li>
          <li>
            <strong>A new division.</strong> The number moves with the fighter. It doesn&apos;t know
            what 15 more pounds will do.
          </li>
          <li>
            <strong>Fighters with few fights.</strong> After two or three fights a number is a rough
            guess. It gets steadier with every fight.
          </li>
        </ul>

        <h2>Why it isn&apos;t quite the Elo of chess</h2>
        <p>
          We call it Elo because the idea and the scale are the same. The math under it is a newer
          method called <a href="https://www.remi-coulom.fr/WHR/">Whole-History Rating</a>, made by
          Rémi Coulom for the game of Go. It&apos;s the part that reads all the fights again. The
          weights by kind of win, the clear-win rule and the three-year ceiling are ours.
        </p>
        <p>
          We chose each of them by testing on fights the method hadn&apos;t seen: tune on 2012 to
          2020, then check on 2021 on. A rule only stays if it doesn&apos;t make the predictions
          worse.
        </p>

        <h2>What changed</h2>
        <ul>
          <li>
            <strong>Dec 24, 2026.</strong> Time away now loosens a number for three years at most.
            Before, there was no ceiling.
          </li>
          <li>
            <strong>Dec 22, 2026.</strong> A finish started to count by who was winning, and a clear
            win started to keep the winner ahead.
          </li>
        </ul>

        <h2>See it at work</h2>
        <ul>
          <li>
            <Link href={paths.rankings()}>The rankings</Link>, pound for pound and by division
          </li>
          <li>
            <Link href={paths.records()}>The best numbers and the biggest upsets</Link>
          </li>
          <li>
            <Link href={paths.compare()}>Compare two fighters</Link> and see who our Elo favors
          </li>
        </ul>
        <p>Every fight page also says what the result did to each number, and why.</p>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <ShareBar url={url} title={TITLE} />
      </div>
    </article>
  );
}
