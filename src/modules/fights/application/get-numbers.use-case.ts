import type { UseCase } from '@/application/use-case';
import {
  type Band,
  calibration,
  type Endings,
  endingsByDivision,
  endingsByYear,
} from '../domain/numbers';
import type { Share } from '../domain/judge';
import type { FightRepository } from './ports/fight.repository';

/** A division with fewer fights than this swings too much to compare. */
const ENOUGH_FIGHTS = 100;
/** A number from a few nights says little, so those fights don't test our Elo. */
const ENOUGH_NIGHTS = 3;

export interface NumbersOutput {
  /** Every fight with a result. */
  readonly fights: number;
  /** Year of the oldest fight; null before the first import. */
  readonly since: string | null;
  readonly years: readonly Endings[];
  readonly divisions: readonly Endings[];
  readonly elo: {
    readonly bands: readonly Band[];
    /** How often the fighter our Elo favored won, over every band. */
    readonly favorites: Share;
    readonly nights: number;
  };
}

/** How fights end, by year and by division, and how often the fighter our Elo favored won. */
export class GetNumbersUseCase implements UseCase<void, NumbersOutput> {
  constructor(private readonly repository: FightRepository) {}

  async execute(): Promise<NumbersOutput> {
    const outcomes = await this.repository.listOutcomes();
    const years = endingsByYear(outcomes);
    return {
      fights: years.reduce((total, year) => total + year.fights, 0),
      since: years[0]?.label ?? null,
      years,
      divisions: endingsByDivision(outcomes, ENOUGH_FIGHTS),
      elo: { ...calibration(outcomes, ENOUGH_NIGHTS), nights: ENOUGH_NIGHTS },
    };
  }
}
