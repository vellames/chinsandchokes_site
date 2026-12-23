import { type BoutResult, career, type CareerEntry } from '@/modules/fights';
import { ResultBadge } from '@/components/atoms/result-badge/result-badge';

const SHOWN = 5;
const AGAINST: Record<BoutResult, string> = {
  win: 'Win over',
  loss: 'Loss to',
  draw: 'Draw with',
  no_contest: 'No contest with',
};

/** How the latest fights went, at a glance. `entries` is the career, newest first. */
export function RecentForm({ entries }: { entries: readonly CareerEntry[] }) {
  const latest = entries.slice(0, SHOWN);
  if (latest.length < 2) return null;
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="text-sm text-muted">
        Last {latest.length}
      </span>
      <ol aria-label={`Last ${latest.length} fights, newest first`} className="flex gap-1.5">
        {latest.map((item, i) => {
          const result = career.entryResult(item);
          const text = `${AGAINST[result]} ${career.entryOpponent(item).name}`;
          return (
            <li key={i} title={text}>
              <span aria-hidden="true">
                <ResultBadge result={result} />
              </span>
              <span className="sr-only">{text}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
