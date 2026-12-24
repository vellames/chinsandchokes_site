import { describe, expect, it } from 'vitest';
import { aFight, aFighter, anElo, aProfile } from '../testing/in-memory-fight-repository';
import type { AnalysedFight, FighterProfile } from './fighter';
import { chanceLine, matchup, matchupHeadline, pairSlug, parsePair } from './matchup';

const rated = (elo: number, over: Partial<NonNullable<FighterProfile['rating']>> = {}) => ({
  elo,
  asOf: '2026-12-12',
  active: true,
  retired: false,
  division: 'Lightweight',
  divisionRank: 1,
  poundForPoundRank: 1,
  ...over,
});

/** The fight of corner a against `opponent`, rated from 1500 to `after`. */
const against = (
  opponent: string,
  winner: 'a' | 'b' | null,
  after = 1500,
  date = '2025-01-01',
): AnalysedFight => {
  const fight = aFight({
    winner,
    method: winner ? 'ko_tko' : 'draw',
    fighters: { a: aFighter('Ana Alves'), b: aFighter(opponent) },
    elo: anElo([1500, after], [1500, 1500]),
  });
  return {
    fight: { ...fight, event: { ...fight.event, date } },
    corner: 'a',
    rounds: [],
    elo: { before: 1500, after },
  };
};
const three = [against('Xis Um', 'a'), against('Xis Dois', 'a'), against('Xis Tres', 'b')];
const ana = (over: Partial<FighterProfile> = {}) =>
  aProfile('Ana Alves', { rating: rated(1950), fights: three, ...over });
const bia = (over: Partial<FighterProfile> = {}) =>
  aProfile('Bia Braga', { rating: rated(1500), fights: three, ...over });

describe('pair addresses', () => {
  it('are the same whoever comes first, and read back', () => {
    expect(pairSlug('petr-yan', 'merab-dvalishvili')).toBe(
      pairSlug('merab-dvalishvili', 'petr-yan'),
    );
    expect(parsePair('merab-dvalishvili-vs-petr-yan')).toEqual(['merab-dvalishvili', 'petr-yan']);
  });

  it("refuses anything that isn't two different fighters", () => {
    for (const slug of ['petr-yan', 'petr-yan-vs-', 'petr-yan-vs-petr-yan', 'a-vs-b-vs-c'])
      expect(parsePair(slug)).toBeNull();
  });
});

describe('matchup', () => {
  it("never sets a man's Elo against a woman's", () => {
    const woman = bia({ rating: rated(2400, { division: "Women's Bantamweight" }) });
    expect(matchup(ana(), woman, 'en')).toMatchObject({ comparable: false, chance: null });
    expect(matchup(ana(), bia(), 'en').comparable).toBe(true);
  });

  it('gives chances that mirror each other and add up to 100', () => {
    const { chance, caveats } = matchup(ana(), bia(), 'en');
    expect(chance).toEqual({ a: 76, b: 24 });
    expect(matchup(bia(), ana(), 'en').chance).toEqual({ a: 24, b: 76 });
    expect(caveats).toEqual([]);
  });

  it('warns about different weights, inactive fighters and newcomers', () => {
    expect(
      matchup(ana(), bia({ rating: rated(1500, { division: 'Heavyweight' }) }), 'en').caveats,
    ).toEqual([expect.stringContaining('different weights')]);
    expect(matchup(ana(), bia({ fights: [against('Xis Um', 'a')] }), 'en').caveats).toEqual([
      expect.stringContaining('Bia Braga is new to our ranking'),
    ]);
    const gone = matchup(ana(), bia({ rating: rated(1700, { active: false }) }), 'en');
    expect(gone.caveats).toEqual([expect.stringContaining("Bia Braga isn't active")]);
    // Someone who left keeps the number of the last fight, not today's.
    expect(gone.chance).toEqual({ a: 76, b: 24 });
  });

  it('shows no chance for a man and a woman, or without an Elo', () => {
    expect(
      matchup(ana(), bia({ rating: rated(1500, { division: "Women's Flyweight" }) }), 'en').chance,
    ).toBeNull();
    expect(matchup(ana(), bia({ rating: null }), 'en').chance).toBeNull();
    expect(matchup(ana(), bia({ rating: null }), 'en').elo).toEqual({ a: 1950, b: null });
  });

  it('lists the fights between them and the opponents they share', () => {
    const met = against('Bia Braga', 'b');
    const a = ana({
      fights: [met, against('Cid Costa', 'a'), against('Cid Costa', 'b'), against('Dia Dias', 'a')],
    });
    const b = bia({ fights: [against('Cid Costa', null), against('Eva Esteves', 'a')] });
    const { meetings, shared } = matchup(a, b, 'en');
    expect(meetings.map((f) => f.id)).toEqual([met.fight.id]);
    expect(shared).toEqual([
      {
        opponent: expect.objectContaining({ name: 'Cid Costa' }),
        results: { a: ['win', 'loss'], b: ['draw'] },
      },
    ]);
  });
});

describe('matchupHeadline', () => {
  const names = { a: 'Alves', b: 'Braga' };
  it('grows with the gap and never names a winner', () => {
    expect(matchupHeadline({ a: 53, b: 47 }, names, 'en')).toBe("Our Elo can't split them");
    expect(matchupHeadline({ a: 42, b: 58 }, names, 'en')).toBe('Braga has the edge');
    expect(matchupHeadline({ a: 76, b: 24 }, names, 'en')).toBe('Alves is the clear favorite');
    expect(matchupHeadline(null, names, 'en')).toBe('Alves and Braga, side by side');
  });
});

describe('chanceLine', () => {
  const names = { a: 'Alves', b: 'Braga' };
  it('says how far apart they are and what the chance means', () => {
    expect(chanceLine({ a: 2252, b: 2301 }, { a: 47, b: 53 }, names, 'en')).toBe(
      'Braga is 49 Elo points ahead. Out of 100 fights between fighters this far apart, our Elo expects the one ahead to win about 53. That is close to a coin flip.',
    );
    expect(chanceLine({ a: 1950, b: 1500 }, { a: 76, b: 24 }, names, 'en')).toBe(
      'Alves is 450 Elo points ahead. Out of 100 fights between fighters this far apart, our Elo expects the one ahead to win about 76.',
    );
    expect(chanceLine({ a: 1501, b: 1500 }, { a: 50, b: 50 }, names, 'en')).toMatch(
      /^Alves is 1 Elo point ahead\./,
    );
  });

  it('gives each an even chance on the same Elo', () => {
    expect(chanceLine({ a: 1500, b: 1500 }, { a: 50, b: 50 }, names, 'en')).toBe(
      'They have the same Elo, so each gets an even chance.',
    );
  });
});
