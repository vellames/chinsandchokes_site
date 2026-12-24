import { career, type CareerEntry } from '@/modules/fights';
import { useT } from '@/i18n/server';
import { ResultBadge } from '@/components/atoms/result-badge/result-badge';

/** How many fights the list shows. */
export const RECENT_FORM_SIZE = 5;

/** How the latest fights went, at a glance. `entries` is the career, newest first. */
export function RecentForm({
  entries,
  bare = false,
}: {
  entries: readonly CareerEntry[];
  /** Only the list: the page says "Last 5" itself. */
  bare?: boolean;
}) {
  const t = useT().parts.recentForm;
  const latest = entries.slice(0, RECENT_FORM_SIZE);
  if (latest.length < 2) return null;
  return (
    <div className="flex items-center gap-3">
      {!bare && (
        <span aria-hidden="true" className="text-sm text-muted">
          {t.last(latest.length)}
        </span>
      )}
      <ol aria-label={t.label(latest.length)} className="flex gap-1.5">
        {latest.map((item, i) => {
          const result = career.entryResult(item);
          const text = t.against[result](career.entryOpponent(item).name);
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
