import type { UseCase } from '@/application/use-case';
import { field, type JudgeTally, type SplitCard, tally } from '../domain/judge';
import type { FightRepository } from './ports/fight.repository';

export interface JudgeOutput {
  readonly tally: JudgeTally;
  /** Every judge together, to read the numbers against. */
  readonly field: ReturnType<typeof field>;
  /** The judge's card on each fight where the cards didn't all name the same winner, newest first. */
  readonly split: readonly SplitCard[];
}

/** One official judge: the numbers, and the cards on the fights that split the judges. */
export class GetJudgeUseCase implements UseCase<{ slug: string }, JudgeOutput | null> {
  constructor(private readonly repository: FightRepository) {}

  async execute({ slug }: { slug: string }): Promise<JudgeOutput | null> {
    const tallies = tally(await this.repository.listJudgedRounds());
    const mine = tallies.find((t) => t.judge.slug === slug);
    if (!mine) return null;
    return {
      tally: mine,
      field: field(tallies),
      split: await this.repository.listSplitCardsOf(slug),
    };
  }
}
