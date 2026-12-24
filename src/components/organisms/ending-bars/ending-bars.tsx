import { formatNumber } from '@/core/format';
import { divisionName, type Endings } from '@/modules/fights';
import { useLocale, useT } from '@/i18n/server';

const PARTS = [
  { key: 'knockouts', tint: 'bg-ink' },
  { key: 'submissions', tint: 'bg-edge' },
  { key: 'decisions', tint: 'bg-line' },
] as const;

/**
 * How the fights of each group ended: the share of each ending as a number and as one bar. A group is a year or
 * a division.
 */
export function EndingBars({ name, rows }: { name: string; rows: readonly Endings[] }) {
  const { common, endingBars: t } = useT().fightParts;
  const locale = useLocale();
  const labels = {
    knockouts: common.methods.ko_tko,
    submissions: common.methods.submission,
    decisions: t.decisions,
  };
  return (
    <div className="card">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-line text-sm text-muted">
            <th scope="col" className="px-4 py-3 font-semibold">
              {name}
            </th>
            <th scope="col" className="px-2 py-3 text-right font-semibold max-sm:hidden">
              {t.fights}
            </th>
            {PARTS.map(({ key, tint }) => (
              <th key={key} scope="col" className="px-2 py-3 text-right font-semibold last:pr-4">
                <span aria-hidden="true" className={`mr-1.5 inline-block size-2.5 ${tint}`} />
                {labels[key]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-line last:border-b-0">
              <th scope="row" className="px-4 pt-3 pb-3.5 font-semibold">
                {divisionName(row.label, locale)}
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
                {formatNumber(row.fights, locale)}
              </td>
              {PARTS.map(({ key }) => (
                <td key={key} className="px-2 py-3 text-right tabular-nums last:pr-4">
                  {common.percent(Math.round((100 * row[key]) / row.fights))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
