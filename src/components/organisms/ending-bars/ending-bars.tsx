import type { Endings } from '@/modules/fights';

const PARTS = [
  { key: 'knockouts', label: 'KO/TKO', tint: 'bg-ink' },
  { key: 'submissions', label: 'Submission', tint: 'bg-edge' },
  { key: 'decisions', label: 'Judges', tint: 'bg-line' },
] as const;

/** How the fights of each group ended: the share of each ending as a number and as one bar. */
export function EndingBars({ name, rows }: { name: string; rows: readonly Endings[] }) {
  return (
    <div className="card">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-line text-sm text-muted">
            <th scope="col" className="px-4 py-3 font-semibold">
              {name}
            </th>
            <th scope="col" className="px-2 py-3 text-right font-semibold max-sm:hidden">
              Fights
            </th>
            {PARTS.map(({ key, label, tint }) => (
              <th key={key} scope="col" className="px-2 py-3 text-right font-semibold last:pr-4">
                <span
                  aria-hidden="true"
                  className={`mr-1.5 inline-block size-2.5 rounded-xs ${tint}`}
                />
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-line last:border-b-0">
              <th scope="row" className="px-4 pt-3 pb-3.5 font-semibold">
                {row.label}
                <span
                  aria-hidden="true"
                  className="mt-2 flex h-2 overflow-hidden rounded-full bg-fill"
                >
                  {PARTS.map(({ key, tint }) => (
                    <span
                      key={key}
                      className={tint}
                      style={{ width: `${(100 * row[key]) / row.fights}%` }}
                    />
                  ))}
                </span>
              </th>
              <td className="px-2 py-3 text-right text-muted tabular-nums max-sm:hidden">
                {row.fights.toLocaleString('en-US')}
              </td>
              {PARTS.map(({ key }) => (
                <td key={key} className="px-2 py-3 text-right tabular-nums last:pr-4">
                  {Math.round((100 * row[key]) / row.fights)}%
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
