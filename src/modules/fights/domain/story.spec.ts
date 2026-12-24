import { describe, expect, it } from 'vitest';
import { aCard, aFight, aFighter, aRound } from '../testing/in-memory-fight-repository';
import {
  aiLine,
  cardsNote,
  clock,
  dek,
  headline,
  howItEnded,
  lesson,
  list,
  names,
  officialTotals,
  resultLine,
  roundText,
  roundTitle,
} from './story';

describe('names', () => {
  it('uses short names, or full ones when they are the same', () => {
    expect(names({ a: aFighter('Song Yadong', 'Song'), b: aFighter('Rob Font') })).toEqual({
      a: 'Song',
      b: 'Font',
    });
    expect(names({ a: aFighter('Jean Silva'), b: aFighter('Bruno Silva') })).toEqual({
      a: 'Jean Silva',
      b: 'Bruno Silva',
    });
  });
});

describe('cardsNote', () => {
  it('says what is missing', () => {
    const note = cardsNote(
      aFight({ ai: null, scorecards: [], method: 'ko_tko', winner: 'a' }),
      'en',
    );
    expect(note).toContain("Our AI judge didn't score this fight.");
    expect(note).toContain('There is no public official card');
    expect(cardsNote(aFight({ scorecards: [] }), 'en')).toContain(
      "We couldn't confirm the official round scores",
    );
  });

  it('names the rounds the judges split on and the points taken away', () => {
    const note = cardsNote(aFight({ deductions: [{ corner: 'a', round: 1, points: 1 }] }), 'en');
    expect(note).toMatch(/judges disagreed on rounds? \d/);
    expect(note).toMatch(/The referee took a point from \S+ in round 1/);
  });
});

describe('howItEnded', () => {
  it('leaves the winner out and starts like a sentence', () => {
    expect(howItEnded(aFight(), 'en')).toBe('Split decision');
    expect(howItEnded(aFight({ method: 'ko_tko', winner: 'a', endRound: 2 }), 'en')).toBe(
      'KO/TKO in round 2',
    );
    expect(howItEnded(aFight({ method: 'submission', winner: 'a', endRound: 1 }), 'en')).toBe(
      'Submission in round 1',
    );
    expect(howItEnded(aFight({ method: 'draw', winner: null }), 'en')).toBe('Draw');
  });
});

describe('fight text', () => {
  it('tells a split decision that came down to one round', () => {
    const fight = aFight({ isTitle: true });
    expect(headline(fight, 'en')).toBe('Alves vs. Braga came down to one round');
    expect(dek(fight, 'en')).toBe(
      'The judges agreed on every round but one. Round 3 split them, and it decided the title.',
    );
    expect(resultLine(fight, 'en')).toBe('Braga, split decision');
    expect(aiLine(fight, 'en')).toBe('Alves 29–28');
    expect(officialTotals(fight)).toBe('29–28, 29–28, 28–29');
  });

  it('tells a unanimous decision', () => {
    const cards = [aCard('One', 'bbb'), aCard('Two', 'bbb'), aCard('Three', 'bbb')];
    const fight = aFight({ method: 'decision_unanimous', scorecards: cards });
    expect(headline(fight, 'en')).toBe('Braga beat Alves on all three cards');
    expect(dek(fight, 'en')).toBe('The three judges agreed on who won every round.');
  });

  it('tells a finish, with who was ahead', () => {
    const fight = aFight({
      method: 'submission',
      methodDetail: 'Armbar',
      endRound: 2,
      endSecond: 65,
      rounds: [aRound(1, 'a'), aRound(2, null)],
      ai: { a: 10, b: 9 },
      scorecards: [],
    });
    expect(headline(fight, 'en')).toBe('Braga submitted Alves in round 2');
    expect(dek(fight, 'en')).toBe(
      'Armbar, 1:05 of round 2. Our AI judge had Alves ahead until then after 1 round.',
    );
    expect(roundTitle(fight, aRound(2, null), 'en')).toBe('Round 2: the finish');
  });

  it('never names a winner in a draw or no contest', () => {
    expect(headline(aFight({ method: 'draw', winner: null }), 'en')).toBe(
      'Alves vs. Braga ended in a draw',
    );
    expect(resultLine(aFight({ method: 'no_contest', winner: null }), 'en')).toBe('No contest');
  });

  it('says when the official round scores are missing, and prefers hand-written text', () => {
    expect(dek(aFight({ scorecards: [] }), 'en')).toContain("couldn't confirm");
    expect(headline(aFight({ headline: 'Written by hand' }), 'en')).toBe('Written by hand');
  });
});

describe('round text', () => {
  it('states the numbers and the votes', () => {
    const round = aRound(3, 'a', {
      a: { significantLanded: 1, takedownsLanded: 1, takedownsAttempted: 2, controlSeconds: 91 },
      b: { significantLanded: 30, knockdowns: 1 },
    });
    const fight = aFight({ rounds: [round], deductions: [{ corner: 'a', round: 3, points: 1 }] });
    expect(roundText(fight, round, 'en')).toBe(
      'Braga landed 30 significant strikes to 1. Alves landed 1 of 2 takedowns and held control for 1:31. ' +
        'Braga scored 1 knockdown. The referee took 1 point from Alves. Judges: 1 for Alves, 2 even.',
    );
  });

  it('says so when nothing landed', () => {
    const round = aRound(1, 'a');
    expect(roundText(aFight(), round, 'en')).toBe(
      'Neither fighter landed a significant strike. All three judges gave it to Alves.',
    );
    expect(roundTitle(aFight(), round, 'en')).toBe('Round 1: Alves');
  });
});

describe('helpers', () => {
  it('formats lists and clocks', () => {
    expect(list(['a'], 'en')).toBe('a');
    expect(list(['a', 'b', 'c'], 'en')).toBe('a, b and c');
    expect(clock(61)).toBe('1:01');
  });

  it('takes the lesson from what moved the AI judge', () => {
    expect(lesson(aFight(), 'en')).toContain('head');
    expect(lesson(aFight({ rounds: [] }), 'en')).toBeNull();
  });
});
