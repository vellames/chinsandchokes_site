import type { ReactNode } from 'react';
import { Link } from '@/components/atoms/link/link';
import {
  type BoutMethod,
  career,
  scoring,
  story,
  type TeamFight,
  type TeamRecord,
} from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { rich } from '@/i18n/rich';
import { useLocale, useT } from '@/i18n/server';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ResultBadge } from '@/components/atoms/result-badge/result-badge';
import { Folded } from '@/components/organisms/standings-table/standings-table';

const FIRST = 10;
const WAYS = ['ko_tko', 'submission', 'decision', 'dq'] as const satisfies readonly BoutMethod[];

/** How the team's fights went, who won the most for it and the fights themselves. */
export function TeamFights({
  name,
  team,
  total,
}: {
  name: string;
  team: Omit<TeamRecord, 'fights'> & { fights: readonly TeamFight[] };
  total: number;
}) {
  const { common, teamFights: t } = useT().fightParts;
  const ways = WAYS.filter((way) => way !== 'dq' || team.wins.dq + team.losses.dq > 0);
  return (
    <>
      <section id="record" className="mt-14 scroll-mt-28">
        <h2 className="title">{t.title}</h2>
        <p className="mt-2 mb-6 max-w-2xl text-muted">
          {t.intro(total, team.first.slice(0, 4), team.last.slice(0, 4), name)}
        </p>
        <div className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-2">
          <div>
            <h3 className="subtitle mb-4">{t.howTheyEnded}</h3>
            <div className="card px-4 py-1 sm:px-5">
              <table className="w-full">
                <thead>
                  <tr>
                    <th>
                      <span className="sr-only">{t.method}</span>
                    </th>
                    <th scope="col" className="py-2 text-right">
                      {t.won}
                    </th>
                    <th scope="col" className="py-2 text-right">
                      {t.lost}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ways.map((way) => (
                    <tr key={way} className="border-t border-line">
                      <th scope="row" className="py-2.5 text-left font-normal text-muted">
                        {common.methods[way]}
                      </th>
                      <td className="py-2.5 text-right font-semibold tabular-nums">
                        {team.wins[way]}
                      </td>
                      <td className="py-2.5 text-right font-semibold tabular-nums">
                        {team.losses[way]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 max-w-xl text-sm text-muted">{t.runsHigh}</p>
          </div>
          {team.bestWins.length > 0 && (
            <div>
              <h3 className="subtitle mb-4">{t.biggestWins}</h3>
              <Rows>
                {team.bestWins.map((win) => (
                  <FightRow key={win.fight.id} {...win} value={String(win.opponentElo)} />
                ))}
              </Rows>
              <p className="mt-3 text-sm text-muted">{t.byOpponentElo}</p>
            </div>
          )}
        </div>
      </section>
      <section id="fighters" className="mt-16 scroll-mt-28">
        <h2 className="title">{t.whoWonMost}</h2>
        <p className="mt-2 mb-6 max-w-2xl text-muted">{t.whileHere(name)}</p>
        <div className="max-w-3xl">
          <Folded
            label={common.showOther(team.fighters.length - FIRST)}
            more={team.fighters.length > FIRST && <People rows={team.fighters.slice(FIRST)} />}
          >
            <People rows={team.fighters.slice(0, FIRST)} />
          </Folded>
        </div>
      </section>
      <section id="fights" className="mt-16 scroll-mt-28">
        <h2 className="title mb-6">{common.latestFights}</h2>
        <div className="max-w-3xl">
          <Folded
            label={t.showMore(team.fights.length - FIRST)}
            more={
              team.fights.length > FIRST && (
                <Rows>
                  {team.fights.slice(FIRST).map((f) => (
                    <FightRow key={f.fight.id} {...f} />
                  ))}
                </Rows>
              )
            }
          >
            <Rows>
              {team.fights.slice(0, FIRST).map((f) => (
                <FightRow key={f.fight.id} {...f} />
              ))}
            </Rows>
          </Folded>
        </div>
      </section>
    </>
  );
}

const Rows = ({ children }: { children: ReactNode }) => <ul className="card">{children}</ul>;

function FightRow({ fight, corner, result, value }: TeamFight & { value?: string }) {
  const t = useT().fightParts.teamFights;
  const locale = useLocale();
  return (
    <li className="-mb-px border-b border-line">
      <Link
        href={paths.fight(fight.event.slug, fight.slug)}
        className="group flex items-center gap-3 px-4 py-3 -outline-offset-2 hover:bg-fill"
      >
        <ResultBadge result={result} />
        <span className="min-w-0 grow">
          <span className="block group-hover:underline">
            {rich(
              t.row[result](
                fight.fighters[corner].name,
                fight.fighters[scoring.other(corner)].name,
              ),
              { b: (fighter) => <b className="font-semibold">{fighter}</b> },
            )}
          </span>
          <span className="block text-sm text-muted">
            {t.where(
              story.howItEnded(fight, locale),
              fight.event.name,
              fight.isTitle,
              formatDay(fight.event.date, locale),
            )}
          </span>
        </span>
        {value && <span className="num">{value}</span>}
      </Link>
    </li>
  );
}

function People({ rows }: { rows: TeamRecord['fighters'] }) {
  const locale = useLocale();
  return (
    <ul className="card">
      {rows.map(({ fighter, record }) => (
        <li key={fighter.slug} className="-mb-px border-b border-line">
          <Link
            href={paths.fighter(fighter.slug)}
            className="group flex items-center gap-3 px-4 py-3 -outline-offset-2 hover:bg-fill"
          >
            <FighterThumb fighter={fighter} />
            <span className="min-w-0 grow font-semibold group-hover:underline">{fighter.name}</span>
            <span className="text-right font-bold tabular-nums">
              {career.recordLine(record, locale)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
