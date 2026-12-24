'use client';

import { type ReactNode, useState } from 'react';

/** One cut of a career at a time. The lists are rendered on the server and only shown or hidden here. */
export function CareerFilter({
  views,
}: {
  views: readonly { key: string; label: string; count: number; list: ReactNode }[];
}) {
  const [open, setOpen] = useState(views[0]?.key);
  const picked = views.find((view) => view.key === open) ?? views[0];
  return (
    <>
      {views.length > 1 && (
        <div role="group" aria-label="Show" className="mb-5 flex flex-wrap gap-2">
          {views.map(({ key, label, count }) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === picked?.key}
              aria-label={`${label}, ${count} ${count === 1 ? 'fight' : 'fights'}`}
              onClick={() => setOpen(key)}
              className="chip"
            >
              {label}
              <span className="ml-1.5 tabular-nums opacity-70">{count}</span>
            </button>
          ))}
        </div>
      )}
      {picked?.list}
    </>
  );
}
