import type { StyleTotals } from '../domain/style';
import { aFighter } from './in-memory-fight-repository';

const NO_CONTROL = { clinch: 0, halfGuard: 0, guard: 0, side: 0, back: 0, mount: 0, ground: 0 };

/** A woman with ten fights and an hour in the cage, who did a bit of everything. */
export function aStyle(
  name: string,
  over: Partial<Omit<StyleTotals, 'fighter' | 'control'>> & {
    control?: Partial<StyleTotals['control']>;
  } = {},
): StyleTotals {
  return {
    fighter: aFighter(name),
    women: true,
    division: "Women's Flyweight",
    team: null,
    best: null,
    fights: 10,
    distance: 1800,
    clinch: 600,
    ground: 1200,
    controlled: 300,
    strikes: { head: 60, body: 20, leg: 20 },
    significant: { head: 40, body: 10, leg: 10 },
    taken: 80,
    knockdowns: 1,
    takedownsTried: 10,
    submissionsTried: 2,
    ...over,
    control: { ...NO_CONTROL, ...over.control },
  };
}
