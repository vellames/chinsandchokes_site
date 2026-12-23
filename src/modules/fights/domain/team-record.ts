import { resultOf, tally, waysTo } from './career';
import type { Corner, FighterRef, FightSummary } from './fight';
import type { BoutMethod, BoutResult, FightRecord } from './fighter';
import { stints, teamsOn, type Gym } from './gym';
import { other } from './scoring';
import { teamsOf } from './team';

/** A fight seen from the team's side. */
export interface TeamFight {
  readonly fight: FightSummary;
  readonly corner: Corner;
  readonly result: BoutResult;
}

export interface TeamRecord {
  readonly record: FightRecord;
  /** 0 to 1, draws in the total. Null under `ENOUGH` fights: a few nights say nothing about a gym. */
  readonly winRate: number | null;
  readonly wins: Readonly<Record<BoutMethod, number>>;
  readonly losses: Readonly<Record<BoutMethod, number>>;
  /** Null when nobody from the team fought for a title. */
  readonly titles: FightRecord | null;
  readonly first: string;
  readonly last: string;
  /** Beat the opponents with the highest Elo on the night. */
  readonly bestWins: readonly (TeamFight & { readonly opponentElo: number })[];
  /** Most wins for the team first. */
  readonly fighters: readonly { readonly fighter: FighterRef; readonly record: FightRecord }[];
  /** Newest first. */
  readonly fights: readonly TeamFight[];
}

const ENOUGH = 10;
const BEST_WINS = 5;

/** Fighters who ever trained there, with any spelling of the name. */
export const trainedAt = <T extends { readonly gyms: readonly Gym[] }>(
  name: string,
  people: readonly T[],
): T[] => {
  const keys = new Set(teamsOf(name).map((t) => t.key));
  return people.filter((p) => p.gyms.some((g) => teamsOf(g.name).some((t) => keys.has(t.key))));
};

/**
 * What the team did in the fights we can tie to it. Years when a fighter joined or left don't count, because the fight can be
 * from before or after the move. Neither do fights between two teammates.
 */
export function teamRecord(
  name: string,
  gyms: ReadonlyMap<string, readonly Gym[]>,
  fights: readonly FightSummary[],
): TeamRecord | null {
  const stays = new Map([...gyms].map(([slug, list]) => [slug, stints(list)]));
  const there = (fighter: FighterRef, date: string) =>
    teamsOn(stays.get(fighter.slug) ?? [], date).some((t) => t.name === name && t.move === null);
  const mine = fights
    .flatMap((fight): TeamFight[] => {
      const [a, b] = [
        there(fight.fighters.a, fight.event.date),
        there(fight.fighters.b, fight.event.date),
      ];
      if (a === b) return [];
      const corner = a ? 'a' : 'b';
      return [{ fight, corner, result: resultOf({ fight, corner }) }];
    })
    .sort(
      (x, y) =>
        y.fight.event.date.localeCompare(x.fight.event.date) || x.fight.position - y.fight.position,
    );
  const [newest, oldest] = [mine[0], mine.at(-1)];
  if (!newest || !oldest) return null;

  const record = tally(mine.map((f) => f.result));
  const total = record.wins + record.losses + record.draws;
  const titles = mine.filter((f) => f.fight.isTitle);
  const people = new Map<string, { fighter: FighterRef; results: BoutResult[] }>();
  for (const { fight, corner, result } of mine) {
    const fighter = fight.fighters[corner];
    const row = people.get(fighter.slug) ?? { fighter, results: [] };
    row.results.push(result);
    people.set(fighter.slug, row);
  }
  return {
    record,
    winRate: total >= ENOUGH ? record.wins / total : null,
    wins: waysTo('win', mine),
    losses: waysTo('loss', mine),
    titles: titles.length > 0 ? tally(titles.map((f) => f.result)) : null,
    first: oldest.fight.event.date,
    last: newest.fight.event.date,
    bestWins: mine
      .flatMap((f) => {
        const side = f.fight.elo?.sides[other(f.corner)];
        return f.result === 'win' && side ? [{ ...f, opponentElo: side.before }] : [];
      })
      .sort((x, y) => y.opponentElo - x.opponentElo)
      .slice(0, BEST_WINS),
    fighters: [...people.values()]
      .map(({ fighter, results }) => ({ fighter, record: tally(results) }))
      .sort(
        (x, y) =>
          y.record.wins - x.record.wins ||
          x.record.losses - y.record.losses ||
          x.fighter.name.localeCompare(y.fighter.name),
      ),
    fights: mine,
  };
}
