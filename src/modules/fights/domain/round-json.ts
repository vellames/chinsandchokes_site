import { z } from 'zod';

const count = z.number().int().min(0);

const cornerStats = z.object({
  knockdowns: count,
  significantLanded: count,
  significantAttempted: count,
  headLanded: count,
  bodyLanded: count,
  legLanded: count,
  takedownsLanded: count,
  takedownsAttempted: count,
  submissionAttempts: count,
  /** Null when nobody measured it: most fights before 2001 and the first Contender Series seasons. */
  controlSeconds: count.nullable(),
});

const corner = z.enum(['a', 'b']);

/** Shape of FightRound.stats. */
export const statsSchema = z.object({ a: cornerStats, b: cornerStats });
/** Shape of FightRound.takedowns. */
export const takedownsSchema = z.array(z.object({ corner, second: count, landed: z.boolean() }));
const strikes = z.object({ head: count, body: count, leg: count });
const cornerPositions = z.object({
  /** Seconds in control in each position; `ground` is the rest of the ground. */
  control: z.object({
    clinch: count,
    halfGuard: count,
    guard: count,
    side: count,
    back: count,
    mount: count,
    ground: count,
  }),
  /** Every strike that landed, the light ones too. */
  strikes,
});
/** Shape of FightRound.positions: seconds the round spent in each place, and what each corner did there. */
export const positionsSchema = z.object({
  distance: count,
  clinch: count,
  ground: count,
  a: cornerPositions,
  b: cornerPositions,
});
/** Shape of Fight.deductions. */
export const deductionsSchema = z.array(
  z.object({ corner, round: count.min(1), points: count.min(1) }),
);
