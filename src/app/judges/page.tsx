import type { Metadata } from 'next';
import Link from 'next/link';
import { ShareFacts, shareText } from '@/components/molecules/share-facts/share-facts';
import { getJudges } from '@/modules/fights';
import { paths } from '@/lib/site';

export const metadata: Metadata = {
  title: 'UFC judges by the numbers: who agrees with whom',
  description:
    'How often each official UFC judge gives a round to the same fighter as the other judges, and as our AI judge.',
  alternates: { canonical: paths.judges() },
};

const count = (n: number) => n.toLocaleString('en-US');

export default async function JudgesPage() {
  const { judges, field, total, fights, rounds, enough } = await getJudges();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-4xl sm:text-6xl">UFC judges by the numbers</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        How often each official judge gives a round to the same fighter as the judges sitting next
        to them, and as our AI judge.{' '}
        <Link href={paths.judge()} className="link">
          How our AI judge works
        </Link>
      </p>
      {judges.length === 0 ? (
        <p className="mt-10 border-t border-line py-8 text-muted">
          The judges show up here after the first import of fights with scorecards.
        </p>
      ) : (
        <>
          <section className="mt-12">
            <h2 className="title">All judges together</h2>
            <p className="mt-2 mb-5 max-w-2xl text-muted">
              From {count(rounds)} rounds of {count(fights)} fights that went to the cards, scored
              by {count(total)} judges. Our AI judge learned from most of these rounds, so its
              number here runs a little high: the fair test is on its own page.
            </p>
            <ShareFacts
              label="All judges together"
              facts={[
                {
                  share: field.peers,
                  text: 'of the time, two official judges give a round to the same fighter',
                },
                {
                  share: field.ai,
                  text: 'of the time, our AI judge gives it to the same fighter as an official judge',
                },
                {
                  share: field.alone,
                  text: 'of the time, a judge is alone against the other two',
                },
              ]}
            />
          </section>
          <section className="mt-14">
            <h2 className="title">Judge by judge</h2>
            <p className="mt-2 mb-5 max-w-2xl text-muted">
              The judges with {enough} fights or more, busiest first. This is no ranking of who
              judges best: agreeing with the others isn&apos;t the same as being right, and judges
              who get more close fights will disagree more. A point or two apart is noise.
            </p>
            <div className="card">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-line text-sm text-muted">
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Judge
                    </th>
                    <th scope="col" className="px-2 py-3 text-right font-semibold">
                      Same as other judges
                    </th>
                    <th scope="col" className="px-2 py-3 text-right font-semibold">
                      Same as our AI judge
                    </th>
                    <th scope="col" className="py-3 pr-4 pl-2 text-right font-semibold">
                      Alone
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {judges.map(({ judge, fights: scored, peers, ai, alone, first, last }) => (
                    <tr key={judge.slug} className="border-b border-line last:border-b-0">
                      <th scope="row" className="px-4 py-3 font-normal">
                        <Link
                          href={paths.officialJudge(judge.slug)}
                          className="font-semibold hover:underline"
                        >
                          {judge.name}
                        </Link>
                        <span className="block text-sm text-muted">
                          {count(scored)} fights, {years(first, last)}
                        </span>
                      </th>
                      <td className="px-2 py-3 text-right text-lg font-bold tabular-nums">
                        {shareText(peers)}
                      </td>
                      <td className="px-2 py-3 text-right text-lg tabular-nums">{shareText(ai)}</td>
                      <td className="py-3 pr-4 pl-2 text-right text-lg tabular-nums">
                        {shareText(alone)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {total > judges.length && (
              <p className="mt-4 text-sm text-muted">
                {count(total - judges.length)} more judges scored fewer than {enough} fights. With
                so few, the numbers swing by luck, so they stay out of the table.
              </p>
            )}
          </section>
        </>
      )}
    </div>
  );
}

const years = (first: string, last: string) =>
  first.slice(0, 4) === last.slice(0, 4)
    ? first.slice(0, 4)
    : `${first.slice(0, 4)} to ${last.slice(0, 4)}`;
