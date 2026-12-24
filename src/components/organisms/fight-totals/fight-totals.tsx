import { type Fight, story } from '@/modules/fights';
import { useT } from '@/i18n/server';

/** Both fighters' stats added up over the fight. */
export function FightTotals({ fight }: { fight: Fight }) {
  const { common, fightTotals: t } = useT().fightParts;
  const names = story.names(fight.fighters);
  const [a, b] = [story.totals(fight, 'a'), story.totals(fight, 'b')];
  const rows: [string, string | number, string | number][] = [
    [t.significant, a.significantLanded, b.significantLanded],
    [common.stats.head, a.headLanded, b.headLanded],
    [common.stats.body, a.bodyLanded, b.bodyLanded],
    [common.stats.leg, a.legLanded, b.legLanded],
    [t.knockdowns, a.knockdowns, b.knockdowns],
    [
      common.stats.takedowns,
      common.of(a.takedownsLanded, a.takedownsAttempted),
      common.of(b.takedownsLanded, b.takedownsAttempted),
    ],
    [t.submissionAttempts, a.submissionAttempts, b.submissionAttempts],
    ...(a.controlSeconds !== null && b.controlSeconds !== null
      ? [
          [t.control, story.clock(a.controlSeconds), story.clock(b.controlSeconds)] as [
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
              <span className="sr-only">{t.stat}</span>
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
  const { common, fightTotals: t } = useT().fightParts;
  if (rounds.length === 0) return null;
  return (
    <>
      <h2 className="title">{t.groundTime}</h2>
      <ul className="mt-6">
        {rounds.map((r) => (
          <li key={r.number} className="grid min-h-9 grid-cols-[2rem_1fr_7rem] items-center gap-3">
            <b>{common.roundShort(r.number)}</b>
            <span aria-hidden className="flex h-2.5 overflow-hidden bg-fill">
              <span
                className="bg-ink"
                style={{ width: `${(100 * r.ground) / Math.max(r.seconds, 1)}%` }}
              />
            </span>
            <span className="text-sm text-muted">
              {common.of(story.clock(r.ground), story.clock(r.seconds))}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
