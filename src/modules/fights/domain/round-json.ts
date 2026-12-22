import { z } from "zod";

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
  controlSeconds: count,
});

const corner = z.enum(["a", "b"]);

/** Shape of FightRound.stats. */
export const statsSchema = z.object({ a: cornerStats, b: cornerStats });
/** Shape of FightRound.takedowns. */
export const takedownsSchema = z.array(z.object({ corner, second: count, landed: z.boolean() }));
/** Shape of Fight.deductions. */
export const deductionsSchema = z.array(z.object({ corner, round: count.min(1), points: count.min(1) }));
