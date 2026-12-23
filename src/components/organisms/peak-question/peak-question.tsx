'use client';

import Link from 'next/link';
import { type ReactNode, useState } from 'react';

interface Option {
  readonly name: string;
  readonly peak: number;
  /** "after UFC 254, Oct 24, 2020". */
  readonly when: string;
  readonly thumb: ReactNode;
}

/** Two fighters, one guess: who reached the higher Elo. The numbers only show after the pick. */
export function PeakQuestion({
  options,
  href,
}: {
  options: readonly [Option, Option];
  href: string;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const [higher, lower] = [...options].sort((x, y) => y.peak - x.peak) as [Option, Option];
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map(({ name, peak, when, thumb }) => (
          <button
            key={name}
            type="button"
            aria-pressed={picked === name}
            aria-label={picked ? undefined : name}
            onClick={() => setPicked(name)}
            className="flex min-h-24 cursor-pointer items-center gap-4 rounded-lg border border-line bg-fill p-4 text-left hover:border-edge aria-pressed:border-ink"
          >
            {thumb}
            <span className="min-w-0">
              <span className="block text-lg font-semibold">{name}</span>
              {picked && (
                <span className="block text-sm text-muted">
                  Peak {peak}, {when}
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
      <p role="status" className="mt-4 min-h-6 font-semibold">
        {picked &&
          `${picked === higher.name ? 'Right' : 'Not this time'}. ${higher.name} peaked ${higher.peak - lower.peak} ${higher.peak - lower.peak === 1 ? 'point' : 'points'} higher.`}
      </p>
      {picked && (
        <Link href={href} className="link mt-1 inline-flex min-h-11 items-center">
          See them side by side
        </Link>
      )}
    </>
  );
}
