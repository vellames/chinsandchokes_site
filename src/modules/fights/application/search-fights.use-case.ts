import { type Page, pageWindow, toPage } from '@/application/pagination';
import type { UseCase } from '@/application/use-case';
import type { FightSummary } from '../domain/fight';
import type { FightFilter } from '../domain/fight-filter';
import type { FightRepository } from './ports/fight.repository';

export const FIGHT_PAGE_SIZE = 40;

export interface SearchFightsInput {
  /** Part of a fighter's name. */
  readonly name: string | null;
  readonly filter: FightFilter;
  readonly page: number;
}

/** One page of fights by name and filter, newest first. Null past the last page. */
export class SearchFightsUseCase implements UseCase<SearchFightsInput, Page<FightSummary> | null> {
  constructor(private readonly repository: FightRepository) {}

  async execute({ name, filter, page }: SearchFightsInput): Promise<Page<FightSummary> | null> {
    const result = await this.repository.search({
      name,
      filter,
      ...pageWindow(page, FIGHT_PAGE_SIZE),
    });
    return toPage(result, page, FIGHT_PAGE_SIZE);
  }
}
