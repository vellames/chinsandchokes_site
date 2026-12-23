import { type AnalysedFight, career } from "@/modules/fights";

const percent = (share: number) => `${Math.round(100 * share)}%`;

/** Averages, how the fights ended and how often our AI judge agreed. */
export function FighterNumbers({ fights }: { fights: readonly AnalysedFight[] }) {
  const average = career.averages(fights);
  const { decisions, sameWinner } = career.agreementOf(fights);
  const wins = career.waysTo("win", fights);
  const losses = career.waysTo("loss", fights);
  const ways = [
    ["KO/TKO", wins.ko_tko, losses.ko_tko],
    ["Submission", wins.submission, losses.submission],
    ["Decision", wins.decision, losses.decision],
    ...(wins.dq + losses.dq > 0 ? [["Disqualification", wins.dq, losses.dq] as const] : []),
  ] as const;
  const stats = average && [
    { value: average.landed.toFixed(1), label: "significant strikes landed per minute", note: average.accuracy !== null && `${percent(average.accuracy)} of the ones thrown` },
    { value: average.absorbed.toFixed(1), label: "significant strikes taken per minute", note: null },
    { value: average.takedowns.toFixed(1), label: "takedowns per 15 minutes", note: average.takedownAccuracy !== null && `${percent(average.takedownAccuracy)} of the ones tried` },
    ...(average.control !== null ? [{ value: percent(average.control), label: "of the time in control of the opponent", note: null }] : []),
  ];
  return (
    <section className="mt-16 border-y border-line bg-graphite-2">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        {stats && (
          <div>
            <h2 className="headline text-4xl sm:text-5xl">In an average fight</h2>
            <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-7">
              {stats.map(({ value, label, note }) => (
                <div key={label} className="flex flex-col-reverse justify-end border-t border-line pt-3">
                  <dt className="mt-1">
                    {label}
                    {note && <span className="block text-sm text-muted">{note}</span>}
                  </dt>
                  <dd className="headline text-4xl text-bone sm:text-5xl">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-xl text-sm text-muted">
              From {Math.round(average.minutes)} minutes of fights on this site. A significant strike is any strike from a distance, plus the
              hard ones up close and on the ground.
            </p>
          </div>
        )}
        <div>
          <h2 className="headline text-4xl sm:text-5xl">How the fights ended</h2>
          <table className="mt-4 w-full">
            <thead>
              <tr>
                <th>
                  <span className="sr-only">Method</span>
                </th>
                <th scope="col" className="py-2 text-right">
                  Won
                </th>
                <th scope="col" className="py-2 text-right">
                  Lost
                </th>
              </tr>
            </thead>
            <tbody>
              {ways.map(([label, won, lost]) => (
                <tr key={label} className="border-t border-line">
                  <th scope="row" className="py-2.5 text-left font-normal text-muted">
                    {label}
                  </th>
                  <td className="py-2.5 text-right font-semibold">{won}</td>
                  <td className="py-2.5 text-right font-semibold">{lost}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm text-muted">Only the fights on this site.</p>
          {decisions > 0 && (
            <p className="mt-6 border-t border-lime pt-4">
              Our AI judge picked the same winner as the official judges in{" "}
              <b className="text-lime">
                {sameWinner} of {decisions}
              </b>{" "}
              {decisions === 1 ? "decision" : "decisions"}.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
