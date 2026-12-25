import { site } from './site';

/** What the browser remembers of the fighter of the day. It stays in the browser: there is no account. */

export type GameState = 'playing' | 'solved' | 'lost';
export interface SavedGame {
  /** Slugs, first guess first. */
  readonly guesses: readonly string[];
  readonly state: GameState;
}
/** By day, "2026-12-25". */
export type DailyRecord = Readonly<Record<string, SavedGame>>;

export const RECORD_KEY = 'fighter-of-the-day';

const STATES: readonly unknown[] = ['playing', 'solved', 'lost'];
const isGame = (value: unknown): value is SavedGame =>
  typeof value === 'object' &&
  value !== null &&
  'guesses' in value &&
  Array.isArray(value.guesses) &&
  value.guesses.every((guess) => typeof guess === 'string') &&
  'state' in value &&
  STATES.includes(value.state);

export function readRecord(saved: string | null): DailyRecord {
  try {
    const parsed: unknown = JSON.parse(saved ?? '{}');
    return Object.fromEntries(
      Object.entries(parsed ?? {}).filter(
        ([day, game]) => /^\d{4}-\d{2}-\d{2}$/.test(day) && isGame(game),
      ),
    );
  } catch {
    return {};
  }
}

const dayBefore = (day: string) =>
  new Date(Date.parse(`${day}T00:00:00Z`) - 86_400_000).toISOString().slice(0, 10);

/** The numbers under the game. Today only counts once it is over. */
export function tally(record: DailyRecord, today: string) {
  const over = Object.values(record).filter((game) => game.state !== 'playing');
  const solved = over.filter((game) => game.state === 'solved');
  const todayOver = record[today] && record[today].state !== 'playing';
  let day = todayOver ? today : dayBefore(today);
  let inARow = 0;
  while (record[day]?.state === 'solved') {
    inARow += 1;
    day = dayBefore(day);
  }
  return {
    inARow,
    solved: solved.length,
    played: over.length,
    /** The fewest guesses it ever took. */
    best: solved.length > 0 ? Math.min(...solved.map((game) => game.guesses.length)) : null,
  };
}

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: site.timeZone,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

/** Minutes until the next fighter, at midnight in New York. */
export function minutesToMidnight(now: Date): number {
  const [hours = 0, minutes = 0] = clock.format(now).split(':').map(Number);
  return 24 * 60 - hours * 60 - minutes;
}

/** The card to share: a line per guess, a square per answer, and no name. */
export const squares = (rows: readonly (readonly boolean[])[]): string =>
  rows.map((row) => row.map((hit) => (hit ? '🟨' : '⬛')).join('')).join('\n');
