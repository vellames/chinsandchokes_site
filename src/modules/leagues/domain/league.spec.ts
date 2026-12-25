import { describe, expect, it } from 'vitest';
import { aLeague, aLeagueFighter } from '../testing/league-fixtures';
import { accuracy, record, toDivisions, usualMargin } from './league';

describe('league', () => {
  it('puts the rows in one table per division, light to heavy, men first, each by rank', () => {
    const row = (name: string, division: string, rank: number) => ({
      ...aLeagueFighter(name, { rank }),
      division,
    });

    const sut = toDivisions([
      row('W', "Women's Flyweight", 1),
      row('Second', 'Heavyweight', 2),
      row('Odd', 'Super Heavyweight', 1),
      row('First', 'Heavyweight', 1),
      row('Light', 'Lightweight', 1),
    ]);

    expect(sut.map((d) => [d.name, d.fighters.map((f) => f.name)])).toEqual([
      ['Lightweight', ['Light']],
      ['Heavyweight', ['First', 'Second']],
      ["Women's Flyweight", ['W']],
      ['Super Heavyweight', ['Odd']],
    ]);
  });

  it('writes a record, with the draws only when there are some', () => {
    expect(record(aLeagueFighter('A', { wins: 8, losses: 1 }))).toBe('8-1');
    expect(record(aLeagueFighter('A', { wins: 8, losses: 1, draws: 2 }))).toBe('8-1-2');
  });

  it('says how often the favorite won', () => {
    expect(accuracy(aLeague('PFL'))).toBe(66);
  });

  it('takes the middle margin as the usual one, and zero with nobody', () => {
    const fighters = [250, 900, 300].map((margin) => aLeagueFighter('A', { margin }));

    expect(usualMargin({ divisions: [{ name: 'Heavyweight', fighters }] })).toBe(300);
    expect(usualMargin({ divisions: [] })).toBe(0);
  });
});
