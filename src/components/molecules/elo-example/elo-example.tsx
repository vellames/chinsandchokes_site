import type { ReactNode } from 'react';
import Link from 'next/link';
import { EloChange } from '@/components/atoms/elo-change/elo-change';
import { formatDay } from '@/lib/dates';

type Side = { name: string; before: number; after: number };

/**
 * One real case that shows a rule of our Elo: the fight (or a stretch with no fight, which has no link), how it ended,
 * and each fighter's number before and after.
 */
export function EloExample({
  title,
  href,
  date,
  result,
  sides,
  children,
}: {
  title: string;
  href?: string;
  /** YYYY-MM-DD */
  date?: string;
  result?: string;
  sides: Side[];
  children?: ReactNode;
}) {
  const facts = [date ? formatDay(date) : null, result].filter((fact) => fact != null);
  return (
    <div role="group" aria-label={title} className="card p-5">
      <p className="subtitle">
        {href ? (
          <Link href={href} className="hover:underline">
            {title}
          </Link>
        ) : (
          title
        )}
      </p>
      {facts.length > 0 && (
        <p className="mt-1 flex flex-wrap gap-x-3 text-sm text-muted">
          {facts.map((fact) => (
            <span key={fact}>{fact}</span>
          ))}
        </p>
      )}
      <ul className="mt-4">
        {sides.map(({ name, before, after }) => (
          <li
            key={name}
            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line py-3"
          >
            <span className={after > before ? 'font-bold' : 'text-muted'}>{name}</span>
            <span className="flex items-center gap-3">
              <span className="flex items-baseline">
                <span className="num text-muted">{before}</span>
                <span className="text-sm whitespace-pre text-muted"> to </span>
                <span className="num">{after}</span>
              </span>
              <EloChange change={after - before} />
            </span>
          </li>
        ))}
      </ul>
      {children && <p className="mt-1 text-base leading-relaxed text-muted">{children}</p>}
    </div>
  );
}
