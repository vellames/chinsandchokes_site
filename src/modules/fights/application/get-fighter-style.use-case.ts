import type { UseCase } from '@/application/use-case';
import type { FighterRef } from '../domain/fight';
import { closestTo, type StyleMap, styleMap } from '../domain/style';
import type { FightRepository } from './ports/fight.repository';

export interface FighterStyleOutput {
  readonly map: StyleMap;
  /** The star who fights the most alike, or anyone when there is no star. */
  readonly closest: { readonly fighter: FighterRef; readonly star: boolean } | null;
}

/** Where a fighter's fights take place, for the fighter's page. Null when we saw too little. */
export class GetFighterStyleUseCase implements UseCase<string, FighterStyleOutput | null> {
  constructor(private readonly repository: Pick<FightRepository, 'listStyles'>) {}

  async execute(slug: string): Promise<FighterStyleOutput | null> {
    const styles = await this.repository.listStyles();
    const map = styleMap(styles, slug);
    if (!map) return null;
    const others = closestTo(styles, slug);
    const first = others.find((other) => other.star) ?? others[0];
    return { map, closest: first ? { fighter: first.style.fighter, star: first.star } : null };
  }
}
