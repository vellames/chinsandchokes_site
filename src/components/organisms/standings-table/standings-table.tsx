import type { ReactNode } from 'react';
import { Link } from '@/components/atoms/link/link';
import { countryName } from '@/lib/flags';
import { useLocale, useT } from '@/i18n/server';
import { Flag } from '@/components/atoms/flag/flag';

export interface StandingRow {
  readonly href: string;
  readonly name: string;
  readonly place: number;
  readonly note: string;
  readonly value: number;
}

/** Countries or teams in order, with one number each. `flags` when the names are countries. */
export function StandingsTable({
  rows,
  unit,
  flags = false,
}: {
  rows: readonly StandingRow[];
  unit: string;
  flags?: boolean;
}) {
  const locale = useLocale();
  return (
    <ol className="card">
      {rows.map(({ href, name, place, note, value }) => (
        <li key={href} className="-mb-px border-b border-line">
          <Link
            href={href}
            className={`group grid items-center gap-x-3 px-4 py-3 -outline-offset-2 hover:bg-fill ${flags ? 'grid-cols-[1.75rem_2rem_1fr_auto]' : 'grid-cols-[1.75rem_1fr_auto]'}`}
          >
            <span className="text-muted tabular-nums">{place}</span>
            {flags && (
              <span aria-hidden="true">
                <Flag country={name} className="w-8 rounded-[3px]" />
              </span>
            )}
            <span className="min-w-0">
              <span className="block font-semibold group-hover:underline">
                {flags ? countryName(name, locale) : name}
              </span>
              <span className="block text-sm text-muted">{note}</span>
            </span>
            <span className="text-right">
              <span className="block num">{value}</span>
              <span className="block text-sm text-muted">{unit}</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** The first rows, and the rest one tap away. */
export function FoldedTable({
  rows,
  first,
  ...table
}: {
  rows: readonly StandingRow[];
  first: number;
  unit: string;
  flags?: boolean;
}) {
  const { common } = useT().fightParts;
  const shown = rows.length > first + 3 ? first : rows.length;
  return (
    <Folded
      label={common.showOther(rows.length - shown)}
      more={shown < rows.length && <StandingsTable rows={rows.slice(shown)} {...table} />}
    >
      <StandingsTable rows={rows.slice(0, shown)} {...table} />
    </Folded>
  );
}

export function Folded({
  label,
  more,
  children,
}: {
  label: string;
  more: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      {children}
      {more && (
        <details className="group/more">
          <summary className="link mt-3 flex min-h-11 w-fit cursor-pointer list-none items-center group-open/more:hidden [&::-webkit-details-marker]:hidden">
            {label}
          </summary>
          <div className="mt-4">{more}</div>
        </details>
      )}
    </>
  );
}
