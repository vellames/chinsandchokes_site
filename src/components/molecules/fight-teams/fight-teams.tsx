import Link from 'next/link';
import { Fragment } from 'react';
import type { TeamThen } from '@/modules/fights';
import { paths } from '@/lib/site';

/** Where a fighter trained when the fight happened, not today. */
export function FightTeams({ teams }: { teams: readonly (TeamThen & { slug: string | null })[] }) {
  if (teams.length === 0)
    return (
      <p className="text-sm font-normal text-muted">We don&apos;t know the team at the time</p>
    );
  return (
    <p className="text-sm font-normal text-muted">
      Trained at{' '}
      {teams.map(({ name, slug, move }, i) => (
        <Fragment key={name}>
          {i > 0 && ', '}
          {slug ? (
            <Link
              href={paths.team(slug)}
              className="text-ink underline decoration-mark underline-offset-4"
            >
              {name}
            </Link>
          ) : (
            <span className="text-ink">{name}</span>
          )}
          {move && ` (${move} that year)`}
        </Fragment>
      ))}
    </p>
  );
}
