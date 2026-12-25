import type { ReactNode } from 'react';
import { type AnalysedFight, career } from '@/modules/fights';
import { formatNumber } from '@/core/format';
import { rich } from '@/i18n/rich';
import { useLocale, useT } from '@/i18n/server';

const ONE_DECIMAL = { minimumFractionDigits: 1, maximumFractionDigits: 1 } as const;
const percent = (share: number) => Math.round(100 * share);

/** Averages, how the fights ended and how often our AI judge agreed. `aside` goes next to the endings. */
export function FighterNumbers({
  fights,
  map,
  aside,
}: {
  fights: readonly AnalysedFight[];
  /** Where the control of the averages took place: goes right under them. */
  map?: ReactNode;
  aside?: ReactNode;
}) {
  const { fighterNumbers: t, shared } = useT().profileParts;
  const locale = useLocale();
  const perMinute = (value: number) => formatNumber(value, locale, ONE_DECIMAL);
  const average = career.averages(fights);
  const { decisions, sameWinner } = career.agreementOf(fights);
  const wins = career.waysTo('win', fights);
  const losses = career.waysTo('loss', fights);
  const ways = [
    [shared.methods.koTko, wins.ko_tko, losses.ko_tko],
    [shared.methods.submission, wins.submission, losses.submission],
    [shared.methods.decision, wins.decision, losses.decision],
    ...(wins.dq + losses.dq > 0
      ? [[shared.methods.disqualification, wins.dq, losses.dq] as const]
      : []),
  ] as const;
  const most = Math.max(1, ...ways.map(([, won, lost]) => won + lost));
  const stats = average && [
    {
      value: perMinute(average.landed),
      label: t.landed,
      note: average.accuracy !== null && t.ofThrown(percent(average.accuracy)),
    },
    {
      value: perMinute(average.absorbed),
      label: t.absorbed,
      note: null,
    },
    {
      value: perMinute(average.takedowns),
      label: t.takedowns,
      note: average.takedownAccuracy !== null && t.ofTried(percent(average.takedownAccuracy)),
    },
    ...(average.control !== null
      ? [
          {
            value: shared.percent(percent(average.control)),
            label: t.control,
            note: null,
          },
        ]
      : []),
  ];
  return (
    <section id="numbers" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-16 sm:px-6">
      {stats && (
        <>
          <h2 className="title">{shared.averageFight}</h2>
          <p className="mt-2 mb-6 max-w-2xl text-muted">{t.intro(Math.round(average.minutes))}</p>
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
      {map}
      <div className="flex flex-wrap gap-x-14 gap-y-12">
        <div className="min-w-0 flex-[999_1_30rem]">
          <h2 className="title text-3xl">{t.endings}</h2>
          <div className="card mt-3">
            <table className="w-full">
              <thead>
                <tr className="text-sm text-muted">
                  <th>
                    <span className="sr-only">{t.method}</span>
                  </th>
                  <td aria-hidden="true" className="w-full" />
                  <th scope="col" className="py-2 pl-4 text-right font-semibold">
                    {t.won}
                  </th>
                  <th scope="col" className="py-2 pl-4 text-right font-semibold">
                    {t.lost}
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
          <p className="mt-3 text-sm text-muted">{t.legend}</p>
          {decisions > 0 && (
            <p className="mt-4">
              {rich(t.agreement(sameWinner, decisions), { b: (words) => <b>{words}</b> })}
            </p>
          )}
        </div>
        {aside && <div className="min-w-0 flex-[1_1_20rem] empty:hidden">{aside}</div>}
      </div>
    </section>
  );
}
