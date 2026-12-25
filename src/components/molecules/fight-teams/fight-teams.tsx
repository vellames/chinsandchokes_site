import { Link } from '@/components/atoms/link/link';
import type { TeamThen } from '@/modules/fights';
import { useT } from '@/i18n/server';
import { rich } from '@/i18n/rich';
import { paths } from '@/lib/site';

/** Where a fighter trained when the fight happened, not today. */
export function FightTeams({ teams }: { teams: readonly (TeamThen & { slug: string | null })[] }) {
  const t = useT().parts.fightTeams;
  if (teams.length === 0) return <p className="text-sm font-normal text-muted">{t.unknown}</p>;
  // One mark per team in the sentence (`<team0>`, `<team1>`...), each drawn as that team's link.
  const marks = Object.fromEntries(
    teams.map(({ slug }, i) => [
      `team${i}`,
      (name: string) =>
        slug ? (
          <Link
            href={paths.team(slug)}
            className="text-ink underline decoration-mark underline-offset-4"
          >
            {name}
          </Link>
        ) : (
          <span className="text-ink">{name}</span>
        ),
    ]),
  );
  return <p className="text-sm font-normal text-muted">{rich(t.trainedAt(teams), marks)}</p>;
}
