import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/core/locale';
import { aFight, aFighter, anElo } from '../../testing/in-memory-fight-repository';
import { eloReason } from '../elo-reason';
import { formLine } from '../headlines';
import { factorName, howItEnded, list, resultLine } from '../story';
import { wordsFor } from '.';

const fight = aFight({
  fighters: { a: aFighter('Ana Alves'), b: aFighter('Bia Braga') },
  method: 'ko_tko',
  winner: 'b',
  endRound: 2,
  elo: anElo([1600, 1560], [1500, 1550], { weight: 90, winnerAhead: true, passed: false }),
});

describe('wordsFor', () => {
  it('has a table for every language of the site', () => {
    for (const locale of LOCALES) {
      expect(wordsFor(locale).story.draw).not.toBe('');
      expect(Object.keys(wordsFor(locale))).toEqual(Object.keys(wordsFor('en')));
    }
  });

  it('writes the domain texts with the table of the language asked for', () => {
    for (const locale of LOCALES) {
      const w = wordsFor(locale);

      expect(resultLine(fight, locale)).toBe(w.story.result('Braga', 'ko_tko', 2));
      expect(howItEnded(fight, locale)).toBe(w.story.endingAlone('ko_tko', 2));
      expect(formLine(1500, 1520, locale)).toBe(w.headlines.belowBest(20));
      expect(list(['1', '2', '3'], locale)).toBe(w.text.list(['1', '2', '3']));
      expect(eloReason(fight, 'b', locale)?.sentences).toEqual([
        w.eloReason.underdog.won('Braga'),
        w.eloReason.counted.clearFinish('Braga'),
      ]);
      for (const text of [resultLine(fight, locale), formLine(1500, 1520, locale)]) {
        expect(text.trim()).not.toBe('');
      }
    }
  });
});

describe('factorName', () => {
  it('names what moved our AI judge, and keeps a factor it does not know', () => {
    expect(factorName('head strikes', 'en')).toBe('head strikes');
    expect(factorName('control time', 'pt')).toBe(wordsFor('pt').story.factors['control time']);
    expect(factorName('something new', 'pt')).toBe('something new');
  });

  it('has a lesson for every factor it can name', () => {
    const { factors, lessons } = wordsFor('en').story;

    expect(Object.keys(lessons)).toEqual(Object.keys(factors));
  });
});
