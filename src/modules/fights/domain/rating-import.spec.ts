import { describe, expect, it } from 'vitest';
import { anOfficialImport as official, aRatingImport as fighter } from '../testing/import-fixtures';
import { ratingsImportSchema } from './rating-import';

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
