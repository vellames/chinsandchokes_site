import type { UseCase } from '@/application/use-case';
import type { FighterRef } from '../domain/fight';
import { shortestPath, type Win, winsFrom } from '../domain/path';
import { isWomens } from '../domain/rating';
import type { PathInput } from './find-path.use-case';
import type { FightRepository } from './ports/fight.repository';

export interface StrangePathsOutput {
  readonly featured: readonly {
    readonly from: FighterRef;
    readonly to: FighterRef;
    /** Wins from one to the other. */
    readonly steps: number;
    /** Who is in between, in order. */
    readonly through: readonly FighterRef[];
  }[];
  /** Pairs of ranked fighters far enough apart to be fun. */
  readonly surprises: readonly PathInput[];
}

/** Picked by hand. A pair that has no path (any more) is just left out. */
const FEATURED: readonly PathInput[] = [
  { from: 'matt-serra', to: 'jon-jones' },
  { from: 'jared-gordon', to: 'islam-makhachev' },
  { from: 'holly-holm', to: 'valentina-shevchenko' },
  { from: 'matt-serra', to: 'islam-makhachev' },
  { from: 'chuck-liddell', to: 'alex-pereira' },
];
/** How many of each division go in the draw, how many wins apart they are at least, and how many pairs it keeps. */
const TOP = 5;
const FAR = 3;
const MOST = 60;

export class GetStrangePathsUseCase implements UseCase<void, StrangePathsOutput> {
  constructor(private readonly repository: FightRepository) {}

  async execute(): Promise<StrangePathsOutput> {
    const [wins, ranked] = await Promise.all([
      this.repository.listWins(),
      this.repository.listRanked(),
    ]);
    const graph = winsFrom(wins);
    const paths = FEATURED.flatMap(({ from, to }) => {
      const path = shortestPath(graph, from, to);
      return path ? [path] : [];
    });
    const fighters = await this.fightersOf(paths.flat());
    const top = (ranked?.fighters ?? []).filter((f) => f.divisionRank <= TOP);
    const far = top.flatMap((a) =>
      top
        .filter((b) => isWomens(a.division) === isWomens(b.division))
        .map((b) => ({ from: a.fighter.slug, to: b.fighter.slug }))
        .filter(({ from, to }) => (shortestPath(graph, from, to)?.length ?? 0) >= FAR),
    );
    // Spread over the whole list, so that it isn't all about the first few fighters.
    const every = Math.max(1, Math.ceil(far.length / MOST));
    return {
      featured: paths.flatMap((path) => {
        const [from, ...rest] = [path[0]?.winner, ...path.map((win) => win.loser)].flatMap(
          (slug) => fighters.get(slug ?? '') ?? [],
        );
        const to = rest.pop();
        return from && to ? [{ from, to, steps: path.length, through: rest }] : [];
      }),
      surprises: far.filter((_, i) => i % every === 0),
    };
  }

  private async fightersOf(wins: readonly Win[]): Promise<Map<string, FighterRef>> {
    const fights = await this.repository.listFightsById(wins.map((win) => win.fightId));
    return new Map(
      fights.flatMap(({ fighters: { a, b } }) => [
        [a.slug, a],
        [b.slug, b],
      ]),
    );
  }
}
