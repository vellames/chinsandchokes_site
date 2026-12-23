import Link from 'next/link';
import { gyms, type Stint } from '@/modules/fights';
import { paths } from '@/lib/site';

const LINK = 'underline decoration-mark decoration-2 underline-offset-4';

/** Where the fighter trained, newest first. Gyms with no year go in one line at the end. */
export function TeamHistory({ stays }: { stays: readonly (Stint & { slug: string | null })[] }) {
  const dated = stays.filter((s) => gyms.yearsText(s)).reverse();
  const others = stays.filter((s) => !gyms.yearsText(s));
  if (dated.length === 0) return null;
  return (
    <section id="teams" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
      <h2 className="title">Teams over the years</h2>
      <p className="mt-2.5 mb-6 max-w-2xl text-muted">
        The gyms we have years for. A fighter can train at more than one at the same time.
      </p>
      <ul className="card max-w-2xl">
        {dated.map((stay) => (
          <li
            key={`${stay.key}-${stay.from}-${stay.to}`}
            className="flex items-baseline justify-between gap-4 border-t border-line px-4 py-3 first:border-t-0"
          >
            <span className="min-w-0 font-semibold">
              <Name stay={stay} />
            </span>
            <span className="shrink-0 text-muted tabular-nums">{gyms.yearsText(stay)}</span>
          </li>
        ))}
      </ul>
      {others.length > 0 && (
        <p className="mt-4 max-w-2xl text-sm text-muted">
          Also listed, with no years: {others.map((s) => s.name).join(', ')}.
        </p>
      )}
    </section>
  );
}

const Name = ({ stay: { name, slug } }: { stay: { name: string; slug: string | null } }) =>
  slug ? (
    <Link href={paths.team(slug)} className={LINK}>
      {name}
    </Link>
  ) : (
    name
  );
