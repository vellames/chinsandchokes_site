import type { Clock } from '@/application/ports/clock';
import type { UseCase } from '@/application/use-case';
import { type DailyGame, type FighterCard, play } from '../domain/daily';
import { type FighterCardSource, loadPuzzle } from './daily-answer';

export interface PlayDailyInput {
  /** The day of the game being played; null for today's. */
  readonly day: string | null;
  /** Names or slugs, first guess first. */
  readonly guesses: readonly string[];
}

export interface PlayDailyOutput extends DailyGame {
  readonly day: string;
  /** Whose fights count: "UFC". */
  readonly promotion: string;
  /** Everyone who can be guessed, in alphabetical order. */
  readonly names: readonly string[];
  /** Null while the game is on. */
  readonly answer: FighterCard | null;
}

/** Plays the fighter of the day from the guesses so far. The answer only comes out when the game is over. */
export class PlayDailyUseCase implements UseCase<PlayDailyInput, PlayDailyOutput | null> {
  constructor(
    private readonly source: FighterCardSource,
    private readonly clock: Clock,
  ) {}

  async execute({ day: asked, guesses }: PlayDailyInput): Promise<PlayDailyOutput | null> {
    const puzzle = await loadPuzzle(this.source, this.clock, asked);
    if (!puzzle) return null;
    const { day, promotion, cards, answer } = puzzle;
    const game = play(cards, answer, guesses);
    return {
      ...game,
      day,
      promotion,
      names: [...new Set(cards.map((c) => c.fighter.name))].sort((x, y) => x.localeCompare(y)),
      answer: game.state === 'playing' ? null : answer,
    };
  }
}
