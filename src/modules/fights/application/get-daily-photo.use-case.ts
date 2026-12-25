import type { Clock } from '@/application/ports/clock';
import type { UseCase } from '@/application/use-case';
import type { FighterPhoto } from '../domain/fight';
import { type FighterCardSource, loadPuzzle } from './daily-answer';

/** The drawing of the fighter of a day, clear. It gives the answer away: only the server sees it. */
export class GetDailyPhotoUseCase implements UseCase<{ day: string }, FighterPhoto | null> {
  constructor(
    private readonly source: FighterCardSource,
    private readonly clock: Clock,
  ) {}

  async execute({ day }: { day: string }): Promise<FighterPhoto | null> {
    return (await loadPuzzle(this.source, this.clock, day))?.answer.fighter.photo ?? null;
  }
}
