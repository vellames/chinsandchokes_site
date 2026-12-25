import { z } from 'zod';
import { photoSchema } from './photo';
import { deductionsSchema, positionsSchema, statsSchema, takedownsSchema } from './round-json';

/**
 * One finished event, as referee_model/src/export_site.py writes it. Fighters and judges are referred
 * to by the data source's ids, so sending the same event again updates it.
 */
const id = z.number().int().positive();
const text = z.string().trim().min(1).max(200);
const slug = z
  .string()
  .max(200)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'lowercase letters, digits and single hyphens');
const corner = z.enum(['a', 'b']);
const score = z.number().int().min(0).max(10);
const roundNumber = z.number().int().min(1).max(5);
/** Rounds last 5 minutes today; before 2001 some lasted up to 30. */
const roundSeconds = z.number().int().min(0).max(1800);

const round = z.object({
  number: roundNumber,
  seconds: roundSeconds.nullable(),
  groundSeconds: z.number().int().min(0).nullable(),
  stats: statsSchema,
  takedowns: takedownsSchema.nullable(),
  /** Null, or left out by an older export, when nobody timed the positions. */
  positions: positionsSchema.nullish(),
  ai: z
    .object({
      winner: corner.nullable(),
      a: score,
      b: score,
      confidence: z.number().min(0).max(1),
      factors: z.array(text).max(5),
    })
    .nullable(),
});

const fight = z.object({
  sourceId: id,
  slug,
  position: id,
  weightClass: text,
  isTitle: z.boolean(),
  scheduledRounds: roundNumber,
  a: id,
  b: id,
  method: z.enum([
    'decision_unanimous',
    'decision_split',
    'decision_majority',
    'draw',
    'ko_tko',
    'submission',
    'dq',
    'no_contest',
  ]),
  methodDetail: text.nullable(),
  winner: corner.nullable(),
  endRound: roundNumber,
  endSecond: roundSeconds,
  referee: text.nullable(),
  deductions: deductionsSchema,
  aiTotalA: z.number().int().nullable(),
  aiTotalB: z.number().int().nullable(),
  aiDisagrees: z.boolean(),
  /** Empty when there are no stats for the fight. */
  rounds: z.array(round).max(5),
  scores: z.array(z.object({ judge: id, round: roundNumber, a: score, b: score })).max(25),
});

export const eventImportSchema = z
  .object({
    event: z.object({
      sourceId: id,
      slug,
      name: text,
      date: z.iso.date(),
      venue: text.nullable(),
      city: text.nullable(),
      country: text.nullable(),
      promotion: z.object({ slug, name: text, shortName: text }),
      fights: z.array(fight).min(1).max(30),
    }),
    /** A fighter sent without `photo` keeps the one already stored; null removes it. */
    fighters: z
      .array(
        z.object({ sourceId: id, slug, name: text, shortName: text, photo: photoSchema.nullish() }),
      )
      .max(60),
    judges: z.array(z.object({ sourceId: id, slug, name: text })).max(60),
  })
  .superRefine(({ event, fighters, judges }, ctx) => {
    const known = {
      fighter: new Set(fighters.map((f) => f.sourceId)),
      judge: new Set(judges.map((j) => j.sourceId)),
    };
    const unknown = event.fights.flatMap((f) => [
      ...[f.a, f.b].filter((x) => !known.fighter.has(x)).map((x) => `fighter ${x}`),
      ...f.scores.filter((s) => !known.judge.has(s.judge)).map((s) => `judge ${s.judge}`),
    ]);
    if (unknown.length > 0)
      ctx.addIssue({
        code: 'custom',
        message: `Not in the lists: ${[...new Set(unknown)].join(', ')}`,
      });
  });

export type EventImport = z.infer<typeof eventImportSchema>;
