import type { ReactNode } from 'react';
import { useT } from '@/i18n/server';
import { Bone } from '@/components/atoms/bone/bone';

/** What every skeleton shares: it pulses, and assistive technology hears "Loading" instead of the blocks. */
export function Skeleton({
  label,
  className = '',
  children,
}: {
  /** What is loading, when "Loading" alone is not enough. */
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  const t = useT().parts.skeleton;
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label ?? t.loading}
      className={`animate-pulse ${className}`}
    >
      {children}
    </div>
  );
}

/** The size of an `<h1>` in `headline text-5xl sm:text-7xl`. */
export const H1_BONE = 'h-11 sm:h-[4.25rem]';
/** The size of a `title`. */
const TITLE_BONE = 'h-[1.875rem] sm:h-10';

/** The top of a page: the way back, the title and the lines under it. */
export function HeadBones({ crumb = false, lines = 0 }: { crumb?: boolean; lines?: number }) {
  return (
    <>
      {crumb && <Bone part="crumb" className="h-6 w-28" />}
      <Bone part="title" className={`w-4/5 sm:w-1/2 ${H1_BONE} ${crumb ? 'mt-4' : ''}`} />
      {lines > 0 && (
        <div className="mt-5 max-w-2xl">
          {Array.from({ length: lines }, (_, i) => (
            <Bone
              key={i}
              part="line"
              className={`h-6 ${i > 0 ? 'mt-1.5' : ''} ${i > 0 && i === lines - 1 ? 'w-2/3' : ''}`}
            />
          ))}
        </div>
      )}
    </>
  );
}

/** The title of a section, with the note under it. */
export function TitleBones({ note = false }: { note?: boolean }) {
  return (
    <>
      <Bone part="title" className={`w-64 max-w-full ${TITLE_BONE}`} />
      {note && <Bone part="line" className="mt-2 h-6 max-w-xl" />}
    </>
  );
}

/** A row of chips: a list picker, the parts of a page, the filters. */
export function ChipBones({
  count,
  wide = false,
  className = '',
}: {
  count: number;
  /** For long names, as the lists of rankings. */
  wide?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <Bone key={i} part="chip" className={`h-11 ${wide ? 'w-40' : 'w-28'}`} />
      ))}
    </div>
  );
}

/** Big numbers side by side, each with its line under it. */
export function FactBones({ count }: { count: number }) {
  return (
    <div className="card grid divide-line max-sm:divide-y sm:grid-flow-col sm:auto-cols-fr sm:divide-x">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} data-bone="fact" className="p-5">
          <Bone className="h-12 w-24" />
          <Bone className="mt-1.5 h-6" />
          <Bone className="mt-1.5 h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}

/** A ruled table: a drawing, two lines and a number per row, or one line when there is no drawing. */
export function RowBones({
  rows,
  columns = 1,
  thumb = true,
  head = false,
}: {
  rows: number;
  columns?: 1 | 2;
  thumb?: boolean;
  /** The line with the names of the columns. */
  head?: boolean;
}) {
  return (
    <div className="card">
      {head && (
        <div data-bone="head" className="flex h-10 items-center justify-between px-2">
          <Bone className="h-4 w-28" />
          <Bone className="h-4 w-16" />
        </div>
      )}
      <div className={columns === 2 ? 'grid gap-x-12 md:grid-cols-2' : ''}>
        {Array.from({ length: rows }, (_, i) => (
          <div
            key={i}
            data-bone="row"
            className={`-mb-px flex items-center gap-3.5 border-b border-line px-4 ${thumb ? 'h-[4.5rem]' : 'h-12'} ${head ? 'border-t' : ''}`}
          >
            {thumb && <Bone part="thumb" className="h-12 w-10 shrink-0" />}
            <span className="min-w-0 grow">
              <Bone className="h-5 w-3/5 max-w-56" />
              {thumb && <Bone className="mt-1.5 h-4 w-2/5 max-w-36" />}
            </span>
            <Bone className={`shrink-0 ${thumb ? 'h-7 w-12' : 'h-5 w-24'}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** The cards of a fight list: where and when, a line per fighter, then our AI judge. */
export function FightCardBones({ count }: { count: number }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} data-bone="fight" className="card">
          <div className="px-4 py-3">
            <Bone className="h-5 w-1/2" />
          </div>
          {[0, 1].map((corner) => (
            <div key={corner} className="flex h-15 items-center gap-3 border-t border-line px-4">
              <Bone part="thumb" className="h-12 w-10 shrink-0" />
              <Bone className="h-5 w-2/5" />
              <Bone className="ml-auto h-5 w-11" />
            </div>
          ))}
          <div className="border-t border-line px-4 py-3">
            <Bone className="h-5 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
