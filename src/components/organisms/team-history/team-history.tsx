import Link from 'next/link';
import { gyms, type Stint } from '@/modules/fights';
import { paths } from '@/lib/site';

const LINK = 'underline decoration-mark decoration-2 underline-offset-4';

/**
 * Where the fighter trained, newest first. Gyms with no year go in one line at the end. The page gives it the room:
 * it has no margins of its own.
 * `through` is the year of the latest fight: a stay with no last year is drawn up to it.
 */
export function TeamHistory({
  stays,
  through,
}: {
  stays: readonly (Stint & { slug: string | null })[];
  through?: number;
}) {
  const dated = stays.filter((s) => gyms.yearsText(s)).reverse();
  const others = stays.filter((s) => !gyms.yearsText(s));
  if (dated.length === 0) return null;
  // Only the stays with a first year can be drawn. One with no last year runs to the latest year we know.
  const known = [...dated.flatMap((s) => [s.from, s.to, s.seen]), through ?? null].filter(
    (year) => year !== null,
  );
  const [first, last] = [Math.min(...known), Math.max(...known)];
  const years = last - first + 1;
  const spans = dated.flatMap((stay) =>
    stay.from === null ? [] : [{ stay, start: stay.from, end: stay.to ?? last }],
  );
  return (
    <section id="teams" className="scroll-mt-28">
      <h2 className="title text-3xl">Teams over the years</h2>
      <p className="mt-2 mb-4 max-w-2xl text-sm text-muted">
        The gyms we have years for. A fighter can train at more than one at the same time.
      </p>
      {spans.length > 1 && (
        <div
          data-testid="team-timeline"
          aria-hidden="true"
          className="card mb-4 grid max-w-2xl gap-1.5 py-4"
        >
          {spans.map(({ stay, start, end }) => (
            <span
              key={`${stay.key}-${start}`}
              title={`${stay.name}, ${gyms.yearsText(stay)}`}
              style={{
                marginLeft: `${(100 * (start - first)) / years}%`,
                width: `${(100 * (end - start + 1)) / years}%`,
              }}
              className={`flex h-9 items-center overflow-hidden px-3 text-sm font-semibold whitespace-nowrap ${stay.current ? 'bg-lime text-charcoal' : 'bg-fill'}`}
            >
              {stay.name}
            </span>
          ))}
          <span className="flex justify-between text-sm text-muted tabular-nums">
            <span>{first}</span>
            <span>{last}</span>
          </span>
        </div>
      )}
      <ul className="card max-w-2xl">
        {dated.map((stay) => (
          <li
            key={`${stay.key}-${stay.from}-${stay.to}`}
            className="flex items-baseline justify-between gap-4 border-t border-line py-3 first:border-t-0"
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
