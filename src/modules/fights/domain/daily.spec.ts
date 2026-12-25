import { describe, expect, it } from 'vitest';
import { aFighter } from '../testing/in-memory-fight-repository';
import {
  dayBefore,
  easternDay,
  type FighterCard,
  fighterOfTheDay,
  findCard,
  GUESSES,
  marksOf,
  play,
} from './daily';

const PHOTO = {
  url: '/x.webp',
  author: 'A',
  license: 'CC',
  licenseUrl: null,
  sourceUrl: 'https://x',
};
const card = (name: string, overrides: Partial<FighterCard> = {}): FighterCard => ({
  fighter: { ...aFighter(name), country: 'USA', photo: PHOTO },
  division: 'Lightweight',
  stance: 'Orthodox',
  born: 1989,
  debut: 2011,
  best: 2400,
  wins: 20,
  fights: 30,
  ...overrides,
});
/** 0 is "aa", 27 is "bb": a name has no digits. */
const letters = (i: number) => String.fromCharCode(97 + Math.floor(i / 26), 97 + (i % 26));
const MANY = Array.from({ length: 100 }, (_, i) => card(`Fighter ${letters(i)}`));

describe('easternDay', () => {
  it('changes the day at midnight in New York', () => {
    expect(easternDay(new Date('2026-12-25T04:59:00Z'))).toBe('2026-12-24');
    expect(easternDay(new Date('2026-12-25T05:00:00Z'))).toBe('2026-12-25');
    expect(easternDay(new Date('2026-07-01T04:00:00Z'))).toBe('2026-07-01');
  });

  it('knows the day before', () => {
    expect(dayBefore('2027-01-01')).toBe('2026-12-31');
  });
});

describe('fighterOfTheDay', () => {
  it('is the same all day, whatever the order of the cards', () => {
    const one = fighterOfTheDay(MANY, '2026-12-25');

    expect(fighterOfTheDay([...MANY].reverse(), '2026-12-25')).toEqual(one);
  });

  it('does not come back for two months', () => {
    const days = Array.from({ length: 60 }, (_, i) =>
      new Date(Date.UTC(2026, 11, 25 + i)).toISOString().slice(0, 10),
    );

    const slugs = days.map((day) => fighterOfTheDay(MANY, day)?.fighter.slug);

    expect(new Set(slugs).size).toBe(60);
  });

  it('only picks who has a drawing, enough fights and every answer', () => {
    const only = card('Ana Alves');
    const cards = [
      card('No Drawing', { fighter: aFighter('No Drawing') }),
      card('No Stance', { stance: null }),
      card('No Birthday', { born: null }),
      card('No Elo', { best: null }),
      card('Few Fights', { fights: 9 }),
      only,
    ];

    expect(fighterOfTheDay(cards, '2026-12-25')).toBe(only);
    expect(fighterOfTheDay(cards.slice(0, 5), '2026-12-25')).toBeNull();
  });
});

describe('findCard', () => {
  const cards = [card('José Aldo'), card('Bruno Silva', { fights: 4 }), card('Bruno Silva')];

  it('finds a fighter by name, whatever the accents and capitals, or by slug', () => {
    expect(findCard(cards, ' jose  ALDO ')?.fighter.name).toBe('José Aldo');
    expect(findCard(cards, cards[0]?.fighter.slug ?? '')?.fighter.name).toBe('José Aldo');
    expect(findCard(cards, 'aldo')).toBeNull();
  });

  it('means the one with more fights when two share the name', () => {
    expect(findCard(cards, 'Bruno Silva')?.fights).toBe(30);
  });
});

describe('marksOf', () => {
  it('says what is right, and which way the numbers go', () => {
    const guess = card('Bia Braga', {
      stance: 'Southpaw',
      born: 1988,
      debut: 2011,
      best: 2500,
      fighter: { ...aFighter('Bia Braga'), country: null },
    });

    expect(marksOf(guess, card('Ana Alves'))).toEqual([
      { trait: 'division', value: 'Lightweight', hit: true, answer: null },
      { trait: 'country', value: null, hit: false, answer: null },
      { trait: 'stance', value: 'Southpaw', hit: false, answer: null },
      { trait: 'born', value: 1988, hit: false, answer: 'higher' },
      { trait: 'debut', value: 2011, hit: true, answer: null },
      { trait: 'best', value: 2500, hit: false, answer: 'lower' },
    ]);
  });

  it('gives no direction for a number we do not know', () => {
    const [, , , born] = marksOf(card('Bia Braga', { born: null }), card('Ana Alves'));

    expect(born).toEqual({ trait: 'born', value: null, hit: false, answer: null });
  });
});

describe('play', () => {
  const answer = card('Ana Alves');
  const others = Array.from({ length: 7 }, (_, i) => card(`Other ${letters(i)}`));
  const cards = [answer, ...others];
  const slugs = others.map((o) => o.fighter.slug);

  it('goes on until the fighter is named', () => {
    const start = play(cards, answer, []);
    const wrong = play(cards, answer, slugs.slice(0, 2));
    const right = play(cards, answer, [...slugs.slice(0, 2), 'ana-alves', ...slugs.slice(2)]);

    expect(start).toMatchObject({ rows: [], left: GUESSES, state: 'playing' });
    expect(wrong).toMatchObject({ left: 4, state: 'playing' });
    expect(right.rows).toHaveLength(3);
    expect(right).toMatchObject({ left: 3, state: 'solved' });
  });

  it('ends after six wrong guesses', () => {
    const lost = play(cards, answer, slugs);

    expect(lost.rows).toHaveLength(6);
    expect(lost).toMatchObject({ left: 0, state: 'lost' });
  });

  it('does not count the same guess twice, nor a name nobody has', () => {
    const game = play(cards, answer, ['other-aa', 'other-aa', 'nobody']);

    expect(game.rows.map((r) => r.fighter.slug)).toEqual([slugs[0]]);
    expect(game.left).toBe(5);
  });
});
