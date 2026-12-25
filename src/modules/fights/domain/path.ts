/** From one fighter to another through wins: A beat B, who beat C. A game with the results, not a prediction. */

/** One result. Fighters are slugs. */
export interface Win {
  readonly winner: string;
  readonly loser: string;
  readonly fightId: string;
  /** Calendar day, "2026-05-09". */
  readonly date: string;
}

/** The wins of each fighter, the first one over each opponent, oldest first. */
export type WinGraph = ReadonlyMap<string, readonly Win[]>;

export function winsFrom(wins: readonly Win[]): WinGraph {
  const graph = new Map<string, Map<string, Win>>();
  const inOrder = [...wins].sort(
    (x, y) => x.date.localeCompare(y.date) || x.fightId.localeCompare(y.fightId),
  );
  for (const win of inOrder) {
    const beaten = graph.get(win.winner) ?? new Map<string, Win>();
    if (!beaten.has(win.loser)) beaten.set(win.loser, win);
    graph.set(win.winner, beaten);
  }
  return new Map([...graph].map(([winner, beaten]) => [winner, [...beaten.values()]]));
}

/** The fewest wins that go from one to the other, or null when no chain of wins does. */
export function shortestPath(graph: WinGraph, from: string, to: string): Win[] | null {
  if (from === to) return null;
  const reachedBy = new Map<string, Win | null>([[from, null]]);
  // A Map keeps the order things were added in, and a loop over it sees what is added on the way.
  for (const fighter of reachedBy.keys()) {
    if (fighter === to) break;
    for (const win of graph.get(fighter) ?? [])
      if (!reachedBy.has(win.loser)) reachedBy.set(win.loser, win);
  }
  const path: Win[] = [];
  for (let win = reachedBy.get(to); win; win = reachedBy.get(win.winner)) path.unshift(win);
  return path.length > 0 ? path : null;
}
