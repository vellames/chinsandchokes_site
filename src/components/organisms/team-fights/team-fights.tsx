import Link from 'next/link';
import type { ReactNode } from 'react';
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
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ResultBadge } from '@/components/atoms/result-badge/result-badge';
import { Folded } from '@/components/organisms/standings-table/standings-table';

const FIRST = 10;
const WAYS: readonly (readonly [BoutMethod, string])[] = [
  ['ko_tko', 'KO/TKO'],
  ['submission', 'Submission'],
  ['decision', 'Decision'],
  ['dq', 'Disqualification'],
];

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
  const ways = WAYS.filter(([way]) => way !== 'dq' || team.wins.dq + team.losses.dq > 0);
  return (
    <>
      <section id="record" className="mt-14 scroll-mt-28">
        <h2 className="title">How its fights went</h2>
        <p className="mt-2 mb-6 max-w-2xl text-muted">
          {total.toLocaleString('en-US')} {total === 1 ? 'fight' : 'fights'} from{' '}
          {team.first.slice(0, 4)} to {team.last.slice(0, 4)}, only the ones when we know the
          fighter trained at {name}.
        </p>
        <div className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-2">
          <div>
            <h3 className="subtitle mb-4">How they ended</h3>
            <div className="card px-4 py-1 sm:px-5">
              <table className="w-full">
                <thead>
                  <tr>
                    <th>
                      <span className="sr-only">Method</span>
                    </th>
                    <th scope="col" className="py-2 text-right">
                      Won
                    </th>
                    <th scope="col" className="py-2 text-right">
                      Lost
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ways.map(([way, label]) => (
                    <tr key={way} className="border-t border-line">
                      <th scope="row" className="py-2.5 text-left font-normal text-muted">
                        {label}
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
            <p className="mt-3 max-w-xl text-sm text-muted">
              We don&apos;t know the team in every fight, and we know it more often for famous
              fighters, who win a bit more. So these numbers run a little high. A fighter who
              trained at two gyms counts for both.
            </p>
          </div>
          {team.bestWins.length > 0 && (
            <div>
              <h3 className="subtitle mb-4">Biggest wins</h3>
              <Rows>
                {team.bestWins.map((win) => (
                  <FightRow key={win.fight.id} {...win} value={String(win.opponentElo)} />
                ))}
              </Rows>
              <p className="mt-3 text-sm text-muted">By the opponent&apos;s Elo on the night.</p>
            </div>
          )}
        </div>
      </section>
      <section id="fighters" className="mt-16 scroll-mt-28">
        <h2 className="title">Who won the most here</h2>
        <p className="mt-2 mb-6 max-w-2xl text-muted">
          Wins and losses while training at {name}, not the whole career.
        </p>
        <div className="max-w-3xl">
          <Folded
            label={`Show the other ${team.fighters.length - FIRST}`}
            more={team.fighters.length > FIRST && <People rows={team.fighters.slice(FIRST)} />}
          >
            <People rows={team.fighters.slice(0, FIRST)} />
          </Folded>
        </div>
      </section>
      <section id="fights" className="mt-16 scroll-mt-28">
        <h2 className="title mb-6">Latest fights</h2>
        <div className="max-w-3xl">
          <Folded
            label={`Show ${team.fights.length - FIRST} more`}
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

const VERB = { win: 'beat', loss: 'lost to', draw: 'drew with', no_contest: 'vs.' } as const;

function FightRow({ fight, corner, result, value }: TeamFight & { value?: string }) {
  return (
    <li className="-mb-px border-b border-line">
      <Link
        href={paths.fight(fight.event.slug, fight.slug)}
        className="group flex items-center gap-3 px-4 py-3 -outline-offset-2 hover:bg-fill"
      >
        <ResultBadge result={result} />
        <span className="min-w-0 grow">
          <span className="block group-hover:underline">
            <b className="font-semibold">{fight.fighters[corner].name}</b> {VERB[result]}{' '}
            {fight.fighters[scoring.other(corner)].name}
          </span>
          <span className="block text-sm text-muted">
            {story.howItEnded(fight)}. {fight.event.name}
            {fight.isTitle && ' (title fight)'}, {formatDay(fight.event.date)}
          </span>
        </span>
        {value && <span className="text-lg font-bold tabular-nums">{value}</span>}
      </Link>
    </li>
  );
}

function People({ rows }: { rows: TeamRecord['fighters'] }) {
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
            <span className="text-right font-bold tabular-nums">{career.recordLine(record)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
