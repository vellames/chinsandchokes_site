import { describe, expect, it } from 'vitest';
import { ratingsImportSchema } from './rating-import';

const fighter = {
  sourceId: 1,
  rating: 2566,
  active: true,
  retired: false,
  division: 'Bantamweight',
  divisionRank: 1,
  poundForPoundRank: 5,
  history: [
    { fight: 10, before: 1500, after: 1656, why: { weight: 79, ahead: null, passed: true } },
  ],
};
const official = {
  asOf: '2026-12-12',
  ranks: [{ sourceId: 1, division: 'Bantamweight', rank: 0 }],
};
const accepts = (over: object) =>
  ratingsImportSchema.safeParse({
    asOf: '2026-12-12',
    official,
    fighters: [{ ...fighter, ...over }],
  }).success;

describe('ratingsImportSchema', () => {
  it('accepts ranked, unranked and retired fighters', () => {
    expect(accepts({})).toBe(true);
    expect(
      accepts({ active: false, retired: true, divisionRank: null, poundForPoundRank: null }),
    ).toBe(true);
  });

  it('refuses contradictions', () => {
    for (const over of [
      { poundForPoundRank: null },
      { active: false },
      { division: null },
      { retired: true },
      { history: [] },
      { rating: 25.5 },
    ]) {
      expect(accepts(over)).toBe(false);
    }
  });
});
