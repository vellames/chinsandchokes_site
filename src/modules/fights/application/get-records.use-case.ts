import type { UseCase } from '@/application/use-case';
import type { FightSummary } from '../domain/fight';
import type { EloPeak } from '../domain/rating';
import type { FightRepository } from './ports/fight.repository';

const RECORDS = 20;
/** A number from one or two nights says little, so beating it is no upset. */
const ENOUGH_NIGHTS = 3;

export interface RecordsOutput {
  readonly peaks: readonly EloPeak[];
  readonly upsets: readonly FightSummary[];
  readonly years: readonly EloPeak[];
}

/** The best numbers ever reached and the wins our Elo expected least. */
export class GetRecordsUseCase implements UseCase<void, RecordsOutput> {
  constructor(private readonly repository: FightRepository) {}

  async execute(): Promise<RecordsOutput> {
    const [peaks, upsets, years] = await Promise.all([
      this.repository.listPeaks(RECORDS),
      this.repository.listUpsets(RECORDS, ENOUGH_NIGHTS),
      this.repository.listYearLeaders(),
    ]);
    return { peaks, upsets, years };
  }
}
