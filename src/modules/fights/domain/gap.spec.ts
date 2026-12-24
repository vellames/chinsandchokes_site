import { describe, expect, it } from 'vitest';
import { anAnalysed } from '../testing/fighter-fixtures';
import { aFight, aProfile, aRound } from '../testing/in-memory-fight-repository';
import type { CornerStats } from './fight';
import type { FighterProfile } from './fighter';
import { widestGaps } from './gap';

/** Ten minutes from corner a: `mine` landed by the fighter, `taken` significant strikes by the opponent. */
const tenMinutes = (mine: Partial<CornerStats>, taken = 0) => {
  const rounds = [aRound(1, 'a', { a: mine, b: { significantLanded: taken } }), aRound(2, 'a')];
  return [anAnalysed({ fight: aFight({ rounds }), corner: 'a', rounds })];
};

const NAMES = { a: 'Alves', b: 'Braga' };
const ana = (over: Partial<FighterProfile> = {}) =>
  aProfile('Ana Alves', {
    birthDate: '2001-10-10',
    reachInches: 65,
    fights: tenMinutes(
      {
        significantLanded: 80,
        significantAttempted: 100,
        takedownsLanded: 1,
        controlSeconds: 60,
      },
      60,
    ),
    ...over,
  });
const bia = (over: Partial<FighterProfile> = {}) =>
  aProfile('Bia Braga', {
    birthDate: '1990-10-12',
    reachInches: 64,
    fights: tenMinutes(
      {
        significantLanded: 30,
        significantAttempted: 40,
        takedownsLanded: 1,
        controlSeconds: 180,
      },
      20,
    ),
    ...over,
  });

describe('widestGaps', () => {
  it('names the widest gaps first, each with the two numbers and who has which', () => {
    expect(widestGaps(ana(), bia(), NAMES, 'en')).toEqual([
      { topic: 'Age', figure: '11 years', text: 'Alves was born in 2001, Braga in 1990.' },
      {
        topic: 'Defense',
        figure: '6.0 vs. 2.0',
        text: 'Braga takes 2.0 significant strikes a minute, Alves 6.0.',
      },
      {
        topic: 'Control',
        figure: '10% vs. 30%',
        text: 'Braga spends 30% of a fight in control, Alves 10%.',
      },
      {
        topic: 'Volume',
        figure: '8.0 vs. 3.0',
        text: 'Alves lands 8.0 significant strikes a minute, Braga 3.0.',
      },
    ]);
  });

  it('leaves out what is close, equal or unknown', () => {
    const topics = widestGaps(ana(), bia(), NAMES, 'en', 10).map((gap) => gap.topic);

    // 80% against 75% of the strikes, the same takedowns and an inch of reach are no gap.
    expect(topics).toEqual(['Age', 'Defense', 'Control', 'Volume']);
    expect(
      widestGaps(ana({ birthDate: null }), bia(), NAMES, 'en', 10).map((g) => g.topic),
    ).toEqual(['Defense', 'Control', 'Volume']);
    expect(widestGaps(ana({ fights: [] }), bia(), NAMES, 'en')).toEqual([
      { topic: 'Age', figure: '11 years', text: 'Alves was born in 2001, Braga in 1990.' },
    ]);
  });

  it('says a longer reach, sharper strikes and more takedowns, and lets a year of age go', () => {
    const a = ana({
      birthDate: '1995-01-01',
      reachInches: 72,
      fights: tenMinutes(
        {
          significantLanded: 30,
          significantAttempted: 40,
          takedownsLanded: 4,
          controlSeconds: 180,
        },
        20,
      ),
    });
    const b = bia({
      birthDate: '1996-06-01',
      reachInches: 68,
      fights: tenMinutes(
        {
          significantLanded: 30,
          significantAttempted: 100,
          takedownsLanded: 1,
          controlSeconds: 180,
        },
        20,
      ),
    });

    expect(widestGaps(a, b, NAMES, 'en', 10)).toEqual([
      {
        topic: 'Takedowns',
        figure: '6.0 vs. 1.5',
        text: 'Alves lands 6.0 takedowns per 15 minutes, Braga 1.5.',
      },
      {
        topic: 'Accuracy',
        figure: '75% vs. 30%',
        text: 'Alves lands 75% of the significant strikes thrown, Braga 30%.',
      },
      { topic: 'Reach', figure: '4 inches', text: 'Alves has a 72″ reach, Braga 68″.' },
    ]);
  });
});
