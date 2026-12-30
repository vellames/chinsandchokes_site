'use client';

import { type ReactNode, useState } from 'react';
import { useT } from '@/i18n/client';

const ALL = 'all';

/**
 * The fights of a career, one cut at a time. Every row is rendered on the server and sent once, with the cuts it is in:
 * a list per cut would put the same fights in the page up to four times.
 */
export function CareerFilter({
  views,
  head,
  rows,
  recent,
  older,
}: {
  /** The whole career ("all") comes first. */
  views: readonly { key: string; label: string; count: number }[];
  head: ReactNode;
  rows: readonly { key: string; cuts: readonly string[]; content: ReactNode }[];
  /** How many rows of the whole career show before the reader asks for the others. */
  recent: number;
  /** The words of the button that shows the others. */
  older: string;
}) {
  const t = useT().careerFilter;
  const [cut, setCut] = useState(ALL);
  const [unfolded, setUnfolded] = useState(false);
  const folded = cut === ALL && !unfolded && rows.length > recent;
  return (
    <>
      {views.length > 1 && (
        <div role="group" aria-label={t.show} className="mb-5 flex flex-wrap gap-2">
          {views.map(({ key, label, count }) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === cut}
              aria-label={t.option(label, count)}
              onClick={() => setCut(key)}
              className="chip"
            >
              {label}
              <span className="ml-1.5 tabular-nums opacity-70">{count}</span>
            </button>
          ))}
        </div>
      )}
      <div className="card">
        {head}
        <ul data-cut={cut} className="group/career">
          {rows.map(({ key, cuts, content }, index) => (
            <li
              key={key}
              hidden={!cuts.includes(cut) || (folded && index >= recent)}
              className="career-row career-columns -mb-px border-b border-line py-3"
            >
              {content}
            </li>
          ))}
        </ul>
      </div>
      {folded && (
        <button
          type="button"
          onClick={() => setUnfolded(true)}
          className="mt-3 link min-h-11 cursor-pointer"
        >
          {older}
        </button>
      )}
    </>
  );
}
