import type { ReactNode } from 'react';
import { type AnalysedFight, career } from '@/modules/fights';

const percent = (share: number) => `${Math.round(100 * share)}%`;

/** Averages, how the fights ended and how often our AI judge agreed. `aside` goes next to the endings. */
export function FighterNumbers({
  fights,
  aside,
}: {
  fights: readonly AnalysedFight[];
  aside?: ReactNode;
}) {
  const average = career.averages(fights);
  const { decisions, sameWinner } = career.agreementOf(fights);
  const wins = career.waysTo('win', fights);
  const losses = career.waysTo('loss', fights);
  const ways = [
    ['KO/TKO', wins.ko_tko, losses.ko_tko],
    ['Submission', wins.submission, losses.submission],
    ['Decision', wins.decision, losses.decision],
    ...(wins.dq + losses.dq > 0 ? [['Disqualification', wins.dq, losses.dq] as const] : []),
  ] as const;
  const most = Math.max(1, ...ways.map(([, won, lost]) => won + lost));
  const stats = average && [
    {
      value: average.landed.toFixed(1),
      label: 'significant strikes landed per minute',
      note: average.accuracy !== null && `${percent(average.accuracy)} of the ones thrown`,
    },
    {
      value: average.absorbed.toFixed(1),
      label: 'significant strikes taken per minute',
      note: null,
    },
    {
      value: average.takedowns.toFixed(1),
      label: 'takedowns per 15 minutes',
      note:
        average.takedownAccuracy !== null &&
        `${percent(average.takedownAccuracy)} of the ones tried`,
    },
    ...(average.control !== null
      ? [
          {
            value: percent(average.control),
            label: 'of the time in control of the opponent',
            note: null,
          },
        ]
      : []),
  ];
  return (
    <section id="numbers" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-16 sm:px-6">
      {stats && (
        <>
          <h2 className="title">In an average fight</h2>
          <p className="mt-2 mb-6 max-w-2xl text-muted">
            From {Math.round(average.minutes)} minutes of fights on this site. A significant strike
            is any strike from a distance, plus the hard ones up close and on the ground.
          </p>
          <dl className="mb-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map(({ value, label, note }) => (
              <div
                key={label}
                className="flex flex-col-reverse justify-end border-t-[3px] border-ink pt-3"
              >
                <dt className="mt-2 font-semibold">
                  {label}
                  {note && (
                    <span className="mt-0.5 block text-sm font-normal text-muted">{note}</span>
                  )}
                </dt>
                <dd className="headline text-6xl sm:text-7xl">{value}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <div className="flex flex-wrap gap-x-14 gap-y-12">
        <div className="min-w-0 flex-[999_1_30rem]">
          <h2 className="title text-3xl">How the fights ended</h2>
          <div className="card mt-3">
            <table className="w-full">
              <thead>
                <tr className="text-sm text-muted">
                  <th>
                    <span className="sr-only">Method</span>
                  </th>
                  <td aria-hidden="true" className="w-full" />
                  <th scope="col" className="py-2 pl-4 text-right font-semibold">
                    Won
                  </th>
                  <th scope="col" className="py-2 pl-4 text-right font-semibold">
                    Lost
                  </th>
                </tr>
              </thead>
              <tbody>
                {ways.map(([label, won, lost]) => (
                  <tr key={label} className="border-t border-line">
                    <th scope="row" className="py-2.5 text-left font-semibold whitespace-nowrap">
                      {label}
                    </th>
                    <td aria-hidden="true" className="w-full py-2.5 pl-4">
                      <span data-testid="ways-bar" className="flex h-5 gap-0.5">
                        {won > 0 && (
                          <span className="bg-lime" style={{ width: `${(100 * won) / most}%` }} />
                        )}
                        {lost > 0 && (
                          <span
                            className="border-2 border-ink"
                            style={{ width: `${(100 * lost) / most}%` }}
                          />
                        )}
                      </span>
                    </td>
                    <td className="num py-2.5 pl-4 text-right text-[1.375rem]">{won}</td>
                    <td className="num py-2.5 pl-4 text-right text-[1.375rem]">{lost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted">
            Lime: won. Outline: lost. Only the fights on this site.
          </p>
          {decisions > 0 && (
            <p className="mt-4">
              Our AI judge picked the same winner as the official judges in{' '}
              <b>
                {sameWinner} of {decisions}
              </b>{' '}
              {decisions === 1 ? 'decision' : 'decisions'}.
            </p>
          )}
        </div>
        {aside && <div className="min-w-0 flex-[1_1_20rem] empty:hidden">{aside}</div>}
      </div>
    </section>
  );
}
