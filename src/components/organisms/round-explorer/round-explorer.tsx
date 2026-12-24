'use client';

import { type ReactNode, useId, useRef, useState } from 'react';
import { useT } from '@/i18n/client';

/** Round tabs. Every panel is in the page (search engines read them all); one shows at a time. */
export function RoundExplorer({
  rounds,
  initial,
}: {
  rounds: readonly { number: number; panel: ReactNode }[];
  initial: number;
}) {
  const t = useT().roundExplorer;
  const [current, setCurrent] = useState(initial);
  const tabs = useRef(new Map<number, HTMLButtonElement>());
  const id = useId();

  function move(step: number) {
    const index = rounds.findIndex((r) => r.number === current);
    const next = rounds[(index + step + rounds.length) % rounds.length];
    if (!next) return;
    setCurrent(next.number);
    tabs.current.get(next.number)?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={t.choose} className="flex flex-wrap gap-2">
        {rounds.map(({ number }) => {
          const on = number === current;
          return (
            <button
              key={number}
              ref={(node) => {
                if (node) tabs.current.set(number, node);
                else tabs.current.delete(number);
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${number}`}
              aria-selected={on}
              aria-controls={`${id}-panel-${number}`}
              aria-label={t.round(number)}
              tabIndex={on ? 0 : -1}
              onClick={() => setCurrent(number)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight') move(1);
                if (event.key === 'ArrowLeft') move(-1);
              }}
              className="chip min-w-14"
            >
              {t.tab(number)}
            </button>
          );
        })}
      </div>
      {rounds.map(({ number, panel }) => (
        <div
          key={number}
          role="tabpanel"
          id={`${id}-panel-${number}`}
          aria-labelledby={`${id}-tab-${number}`}
          hidden={number !== current}
          className="card mt-4 p-4 sm:p-6"
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
