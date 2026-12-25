import { describe, expect, it } from 'vitest';
import { shortestPath, type Win, winsFrom } from './path';

const wins = (...pairs: string[]): Win[] =>
  pairs.map((pair, i) => {
    const [winner = '', loser = ''] = pair.split('>');
    return { winner, loser, fightId: `${pair}#${i}`, date: `2020-01-${10 + i}` };
  });

describe('shortestPath', () => {
  it('goes from win to win, by the shortest way', () => {
    const graph = winsFrom(wins('a>b', 'b>c', 'c>d', 'b>d'));

    expect(shortestPath(graph, 'a', 'd')?.map((w) => `${w.winner}>${w.loser}`)).toEqual([
      'a>b',
      'b>d',
    ]);
  });

  it('is null when there is no way, even if the other way around has one', () => {
    const graph = winsFrom(wins('a>b'));

    expect(shortestPath(graph, 'b', 'a')).toBeNull();
    expect(shortestPath(graph, 'a', 'nobody')).toBeNull();
    expect(shortestPath(graph, 'a', 'a')).toBeNull();
  });

  it('gets out of a circle', () => {
    expect(shortestPath(winsFrom(wins('a>b', 'b>a', 'b>c')), 'a', 'c')).toHaveLength(2);
  });

  it('uses the first win when one beat the other twice, whatever the order of the list', () => {
    const [first, second] = wins('a>b', 'a>b') as [Win, Win];

    expect(shortestPath(winsFrom([second, first]), 'a', 'b')).toEqual([first]);
  });
});
