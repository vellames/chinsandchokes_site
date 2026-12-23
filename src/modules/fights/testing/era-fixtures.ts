import type { DivisionEras } from '../domain/era';
import { toEras } from '../domain/era';
import { aFighter } from './in-memory-fight-repository';

const ANA = aFighter('Ana Alves');
const BIA = aFighter('Bia Braga');

/** Lightweight, 2018 to 2021: Ana Alves on top for three years, then Bia Braga while Alves kept the belt. */
export function anEraDivision(overrides: Partial<DivisionEras> = {}): DivisionEras {
  const division = 'Lightweight';
  const [eras] = toEras(
    [
      { year: 2018, division, place: 1, fighter: ANA, elo: 2300 },
      { year: 2019, division, place: 1, fighter: ANA, elo: 2400 },
      { year: 2019, division, place: 2, fighter: BIA, elo: 2300 },
      { year: 2020, division, place: 1, fighter: ANA, elo: 2500 },
      { year: 2020, division, place: 2, fighter: BIA, elo: 2350 },
      { year: 2021, division, place: 1, fighter: BIA, elo: 2380 },
    ],
    [{ date: '2019-03-01', division, fighter: ANA }],
  );
  if (!eras) throw new Error('no eras');
  return { ...eras, ...overrides };
}
