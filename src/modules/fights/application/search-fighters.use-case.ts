import { type Page, pageWindow, toPage } from '@/application/pagination';
import type { UseCase } from '@/application/use-case';
import type { FighterSummary } from '../domain/fighter';
import type { FightRepository } from './ports/fight.repository';

export const FIGHTER_PAGE_SIZE = 60;

export interface SearchFightersInput {
  /** Part of the name. */
  readonly name: string | null;
  /** First letter of the name, lowercase; ignored when there is a name. */
  readonly letter: string | null;
  readonly page: number;
}

/** One page of fighters in alphabetical order. Null past the last page. */
export class SearchFightersUseCase implements UseCase<
  SearchFightersInput,
  Page<FighterSummary> | null
> {
  constructor(private readonly repository: FightRepository) {}

  async execute({ name, letter, page }: SearchFightersInput): Promise<Page<FighterSummary> | null> {
    const result = await this.repository.searchFighters({
      name,
      letter,
      ...pageWindow(page, FIGHTER_PAGE_SIZE),
    });
    return toPage(result, page, FIGHTER_PAGE_SIZE);
  }
}
