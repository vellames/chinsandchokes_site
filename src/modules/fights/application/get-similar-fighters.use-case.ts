import type { UseCase } from '@/application/use-case';
import type { FighterRef } from '../domain/fight';
import {
  closestTo,
  type HabitLine,
  sideBySide,
  type Similar,
  type StyleTotals,
  widest,
} from '../domain/style';
import { teamsOf } from '../domain/team';
import type { FightRepository } from './ports/fight.repository';

export interface SimilarFightersInput {
  readonly slug: string;
  /** List everyone, not only the stars. */
  readonly everyone: boolean;
  readonly limit: number;
}

type Alike = Omit<Similar, 'style'> & { readonly fighter: FighterRef };

export interface SimilarFightersOutput {
  readonly fighter: FighterRef;
  /** Compared with women, or with men. */
  readonly women: boolean;
  /** The closest star, or the closest of all when there is no star. */
  readonly hero: Alike;
  /** The fighter (a) and the hero (b), habit by habit, the widest difference last. */
  readonly lines: readonly HabitLine[];
  /** Closest first. The stars go on from the hero; the list of everyone starts from the top. */
  readonly list: readonly Alike[];
  /** Someone a fan would ask about who isn't on the page: the best teammate, or the best of the division. */
  readonly about: (Alike & { readonly gaps: readonly HabitLine[] }) | null;
}

const GAPS = 2;

/** Who fights like a fighter. Null when we saw too little, or there is nobody to compare. */
export class GetSimilarFightersUseCase implements UseCase<
  SimilarFightersInput,
  SimilarFightersOutput | null
> {
  constructor(private readonly repository: Pick<FightRepository, 'listStyles'>) {}

  async execute({
    slug,
    everyone,
    limit,
  }: SimilarFightersInput): Promise<SimilarFightersOutput | null> {
    const styles = await this.repository.listStyles();
    const own = styles.find((style) => style.fighter.slug === slug);
    const others = closestTo(styles, slug);
    const hero = others.find((other) => other.star) ?? others[0];
    if (!own || !hero) return null;
    const list = others
      .filter((other) => everyone || (other.star && other !== hero))
      .slice(0, limit);
    const about = askedAbout(
      own,
      others.filter((other) => other.star && other !== hero && !list.includes(other)),
    );
    return {
      fighter: own.fighter,
      women: own.women,
      hero: alike(hero),
      lines: sideBySide(styles, slug, hero.style.fighter.slug),
      list: list.map(alike),
      about: about && {
        ...alike(about),
        gaps: widest(styles, slug, about.style.fighter.slug, GAPS),
      },
    };
  }
}

const alike = ({ style, ...similar }: Similar): Alike => ({ ...similar, fighter: style.fighter });

/** The same gym comes with several spellings, so the names are joined first. */
const teams = ({ team }: StyleTotals) => teamsOf(team).map(({ key }) => key);

function askedAbout(own: StyleTotals, stars: readonly Similar[]): Similar | null {
  const best = (list: readonly Similar[]) =>
    [...list].sort((x, y) => (y.style.best ?? 0) - (x.style.best ?? 0))[0];
  return (
    best(stars.filter(({ style }) => teams(style).some((team) => teams(own).includes(team)))) ??
    best(stars.filter(({ style }) => style.division === own.division)) ??
    null
  );
}
