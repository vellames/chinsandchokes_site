import { z } from 'zod';

/** Ratings as referee_model/src/site_ranking/export.py writes them. Replaces the rating and the whole Elo history of each fighter. */
const id = z.number().int().positive();
const elo = z.number().int().min(0).max(5000);
const rank = z.number().int().positive().nullable();

/** Null when the fighter had several fights that night. */
const why = z
  .object({
    weight: z.number().int().min(0).max(100),
    ahead: z.boolean().nullable(),
    passed: z.boolean(),
  })
  .nullable();

/** The UFC's own ranking; rank 0 is the champion. */
const official = z.object({
  asOf: z.iso.date(),
  ranks: z
    .array(
      z.object({
        sourceId: id,
        division: z.string().trim().min(1).max(60),
        rank: z.number().int().min(0).max(15),
      }),
    )
    .max(400),
});

const fighter = z
  .object({
    sourceId: id,
    rating: elo,
    active: z.boolean(),
    retired: z.boolean(),
    division: z.string().trim().min(1).max(60).nullable(),
    divisionRank: rank,
    poundForPoundRank: rank,
    /** One entry per fight night, on its last fight. */
    history: z
      .array(z.object({ fight: id, before: elo, after: elo, why }))
      .min(1)
      .max(200),
  })
  .refine(
    (f) => (f.divisionRank === null) === (f.poundForPoundRank === null),
    'A ranked fighter needs both ranks',
  )
  .refine(
    (f) => f.divisionRank === null || (f.active && f.division !== null),
    'Only active fighters with a division are ranked',
  )
  .refine((f) => !(f.active && f.retired), 'A retired fighter is not active');

export const ratingsImportSchema = z.object({
  asOf: z.iso.date(),
  fighters: z.array(fighter).min(1).max(5000),
  official,
});

export type RatingsImport = z.infer<typeof ratingsImportSchema>;
