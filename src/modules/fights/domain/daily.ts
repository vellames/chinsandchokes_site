import type { FighterRef } from './fight';

/** The fighter of the day: one fighter to guess, in six tries, the same for everyone until midnight in New York. */

export const GUESSES = 6;
/** Enough of a career for a fan to have a chance. */
const FEWEST_FIGHTS = 10;
/** Days until a fighter can come back. */
const REST = 60;
/** The draw starts here every time, so that the days before a day are always the same ones. */
const FIRST_DAY = '2026-12-01';

/** What a guess is compared by. The fights are the ones in the promotion of the game. */
export interface FighterCard {
  readonly fighter: FighterRef;
  /** The weight class of the last fight. */
  readonly division: string;
  readonly stance: string | null;
  /** Year. */
  readonly born: number | null;
  /** Year of the first fight. */
  readonly debut: number;
  /** The highest Elo after a fight. */
  readonly best: number | null;
  readonly wins: number;
  readonly fights: number;
}

export type Trait = 'division' | 'country' | 'stance' | 'born' | 'debut' | 'best';

export interface Mark {
  readonly trait: Trait;
  /** What the guessed fighter has; null when we don't know. */
  readonly value: string | number | null;
  readonly hit: boolean;
  /** For a number: which way the answer is. */
  readonly answer: 'higher' | 'lower' | null;
}

export interface GuessRow {
  readonly fighter: FighterRef;
  readonly marks: readonly Mark[];
}

export interface DailyGame {
  readonly rows: readonly GuessRow[];
  readonly left: number;
  readonly state: 'playing' | 'solved' | 'lost';
}

const eastern = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/New_York',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/** The calendar day in New York, "2026-12-25". */
export const easternDay = (now: Date): string => eastern.format(now);

const shift = (day: string, by: number): string => {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + by);
  return date.toISOString().slice(0, 10);
};

export const dayBefore = (day: string): string => shift(day, -1);

/** FNV-1a: spreads the fighters over the days without a table of who comes when. */
function hash(text: string): number {
  let value = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) value = Math.imul(value ^ text.charCodeAt(i), 0x01000193);
  // The last mix, so that two days in a row don't look alike.
  value = Math.imul(value ^ (value >>> 16), 0x85ebca6b);
  return (value ^ (value >>> 13)) >>> 0;
}

const canBeAnswer = ({ fighter, stance, born, best, fights }: FighterCard) =>
  fighter.photo !== null &&
  fighter.country !== null &&
  stance !== null &&
  born !== null &&
  best !== null &&
  fights >= FEWEST_FIGHTS;

/**
 * Who it is on a day. Each day every fighter draws a number and the lowest one wins, so a new fighter in the data
 * only changes the days that fighter wins. The days before are drawn too, to leave out who was there lately.
 */
export function fighterOfTheDay(cards: readonly FighterCard[], day: string): FighterCard | null {
  const pool = cards.filter(canBeAnswer);
  const rest = Math.min(REST, pool.length - 1);
  const recent: string[] = [];
  let winner: FighterCard | null = null;
  for (let date = FIRST_DAY; date <= day; date = shift(date, 1)) {
    const resting = new Set(rest > 0 ? recent.slice(-rest) : []);
    let lowest = Infinity;
    for (const card of pool) {
      const drawn = hash(`${date}:${card.fighter.slug}`);
      if (drawn < lowest && !resting.has(card.fighter.slug)) [lowest, winner] = [drawn, card];
    }
    if (winner) recent.push(winner.fighter.slug);
  }
  return winner;
}

const plain = (name: string) =>
  name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim().replace(/\s+/g, ' ');

/** Who a guess names: a slug, or the full name whatever the accents. Of two with the same name, the one with more fights. */
export function findCard(cards: readonly FighterCard[], guess: string): FighterCard | null {
  const wanted = plain(guess);
  const found = cards.filter(
    ({ fighter }) => fighter.slug === guess || plain(fighter.name) === wanted,
  );
  return found.sort((x, y) => y.fights - x.fights)[0] ?? null;
}

export function marksOf(guess: FighterCard, answer: FighterCard): Mark[] {
  const same = (trait: Trait, value: string | null, right: string | null): Mark => ({
    trait,
    value,
    hit: value !== null && value === right,
    answer: null,
  });
  const number = (trait: Trait, value: number | null, right: number | null): Mark => ({
    trait,
    value,
    hit: value !== null && value === right,
    answer:
      value === null || right === null || value === right
        ? null
        : right > value
          ? 'higher'
          : 'lower',
  });
  return [
    same('division', guess.division, answer.division),
    same('country', guess.fighter.country, answer.fighter.country),
    same('stance', guess.stance, answer.stance),
    number('born', guess.born, answer.born),
    number('debut', guess.debut, answer.debut),
    number('best', guess.best, answer.best),
  ];
}

/** The whole game from its guesses, in order: nothing is kept between one and the next. */
export function play(
  cards: readonly FighterCard[],
  answer: FighterCard,
  guesses: readonly string[],
): DailyGame {
  const rows: GuessRow[] = [];
  let solved = false;
  for (const guess of guesses) {
    if (solved || rows.length === GUESSES) break;
    const card = findCard(cards, guess);
    if (!card || rows.some((row) => row.fighter.slug === card.fighter.slug)) continue;
    rows.push({ fighter: card.fighter, marks: marksOf(card, answer) });
    solved = card.fighter.slug === answer.fighter.slug;
  }
  const left = GUESSES - rows.length;
  return { rows, left, state: solved ? 'solved' : left === 0 ? 'lost' : 'playing' };
}
