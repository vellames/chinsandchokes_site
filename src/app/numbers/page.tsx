import type { Metadata } from 'next';
import Link from 'next/link';
import { shareText } from '@/components/molecules/share-facts/share-facts';
import { EndingBars } from '@/components/organisms/ending-bars/ending-bars';
import { getNumbers } from '@/modules/fights';
import { paths } from '@/lib/site';

export const metadata: Metadata = {
  title: 'The UFC in numbers: how fights end, and our Elo checked',
  description:
    'How UFC fights end in each division and each year, and how often the fighter our Elo favored really won.',
  alternates: { canonical: paths.numbers() },
};

const count = (n: number) => n.toLocaleString('en-US');
const percent = (part: number) => `${(100 * part).toFixed(1)}%`;

export default async function NumbersPage() {
  const { fights, since, years, divisions, elo } = await getNumbers();
  return (
    <div className="mx-auto max-w-4xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-4xl sm:text-6xl">The UFC in numbers</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        How fights end, and how often the fighter our Elo favored really won.
        {since && ` From ${count(fights)} fights since ${since}.`}
      </p>
      {years.length === 0 ? (
        <p className="mt-10 border-t border-line py-8 text-muted">
          The numbers show up here after the first import of fights.
        </p>
      ) : (
        <>
          {elo.bands.length > 0 && (
            <section className="mt-12">
              <h2 className="title">Does our Elo get it right?</h2>
              <p className="mt-2 max-w-2xl text-muted">
                Before each fight, our Elo gives the higher number a chance of winning. If it says
                60%, that fighter should win about 6 fights in 10. This is what happened.
              </p>
              <p className="mt-4 mb-5 font-semibold">
                The fighter it favored won {shareText(elo.favorites)} of{' '}
                {count(elo.favorites.total)} fights.
              </p>
              <div className="card">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-line text-sm text-muted">
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Chance it gave
                      </th>
                      <th scope="col" className="px-2 py-3 text-right font-semibold">
                        Fights
                      </th>
                      <th scope="col" className="px-2 py-3 text-right font-semibold">
                        It said
                      </th>
                      <th scope="col" className="py-3 pr-4 pl-2 text-right font-semibold">
                        Favorite won
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {elo.bands.map(({ from, to, fights: tested, said, won }) => (
                      <tr key={from} className="border-b border-line last:border-b-0">
                        <th scope="row" className="px-4 py-3 font-semibold">
                          {to === 100 ? `${from}% or more` : `${from}% to ${to}%`}
                        </th>
                        <td className="px-2 py-3 text-right text-muted tabular-nums">
                          {count(tested)}
                        </td>
                        <td className="px-2 py-3 text-right tabular-nums">{percent(said)}</td>
                        <td className="py-3 pr-4 pl-2 text-right text-lg font-bold tabular-nums">
                          {percent(won / tested)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 max-w-2xl text-sm text-muted">
                Only fights with a winner where both fighters had more than {elo.nights} rated
                nights behind them: before that, a number says little. Each chance uses only what
                had happened by that night. With few fights in a row, a few points of difference are
                luck. It says who our Elo favors, not who will win, and it&apos;s no betting advice.{' '}
                <Link href={`${paths.rankings()}#how`} className="link">
                  How our Elo works
                </Link>
              </p>
            </section>
          )}
          <section className="mt-14">
            <h2 className="title">How fights end in each division</h2>
            <p className="mt-2 mb-5 max-w-2xl text-muted">
              Among the men, the heavier the division, the more fights end by knockout. Judges means
              a decision or a draw. The few that are left ended by disqualification.
            </p>
            <EndingBars name="Division" rows={divisions} />
          </section>
          <section className="mt-14">
            <h2 className="title">How fights end, year by year</h2>
            <p className="mt-2 mb-5 max-w-2xl text-muted">
              The early years had few fights and no judges at first, so their numbers jump around.
            </p>
            <EndingBars name="Year" rows={years.toReversed()} />
          </section>
        </>
      )}
    </div>
  );
}
