import { type Fight, story } from '@/modules/fights';

/** Both fighters' stats added up over the fight. */
export function FightTotals({ fight }: { fight: Fight }) {
  const names = story.names(fight.fighters);
  const [a, b] = [story.totals(fight, 'a'), story.totals(fight, 'b')];
  const rows: [string, string | number, string | number][] = [
    ['Significant strikes', a.significantLanded, b.significantLanded],
    ['Head strikes', a.headLanded, b.headLanded],
    ['Body strikes', a.bodyLanded, b.bodyLanded],
    ['Leg strikes', a.legLanded, b.legLanded],
    ['Knockdowns', a.knockdowns, b.knockdowns],
    [
      'Takedowns',
      `${a.takedownsLanded} of ${a.takedownsAttempted}`,
      `${b.takedownsLanded} of ${b.takedownsAttempted}`,
    ],
    ['Submission attempts', a.submissionAttempts, b.submissionAttempts],
    ...(a.controlSeconds !== null && b.controlSeconds !== null
      ? [
          ['Control time', story.clock(a.controlSeconds), story.clock(b.controlSeconds)] as [
            string,
            string,
            string,
          ],
        ]
      : []),
  ];
  return (
    <div className="card mt-4 px-4 py-1">
      <table className="w-full">
        <thead>
          <tr>
            <th className="w-[44%]">
              <span className="sr-only">Stat</span>
            </th>
            <th scope="col" className="py-2 text-right">
              {names.a}
            </th>
            <th scope="col" className="py-2 text-right">
              {names.b}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, x, y]) => (
            <tr key={label} className="border-t border-line">
              <th scope="row" className="py-2.5 text-left font-normal text-muted">
                {label}
              </th>
              <td className="py-2.5 text-right font-semibold">{x}</td>
              <td className="py-2.5 text-right font-semibold">{y}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** How much of each round was fought on the ground. */
export function GroundTime({ fight }: { fight: Fight }) {
  const rounds = fight.rounds.flatMap((r) =>
    r.groundSeconds === null || r.seconds === null
      ? []
      : [{ ...r, ground: r.groundSeconds, seconds: r.seconds }],
  );
  if (rounds.length === 0) return null;
  return (
    <>
      <h2 className="title">Time on the ground</h2>
      <ul className="mt-6">
        {rounds.map((r) => (
          <li key={r.number} className="grid min-h-9 grid-cols-[2rem_1fr_7rem] items-center gap-3">
            <b>R{r.number}</b>
            <span aria-hidden className="flex h-2.5 overflow-hidden rounded bg-fill">
              <span
                className="bg-ink"
                style={{ width: `${(100 * r.ground) / Math.max(r.seconds, 1)}%` }}
              />
            </span>
            <span className="text-sm text-muted">
              {story.clock(r.ground)} of {story.clock(r.seconds)}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
