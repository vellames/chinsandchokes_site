import { z } from 'zod';
import { gymsSchema } from './gym';
import { photoSchema } from './photo';

/** Profiles as referee_model/src/export_fighters.py writes them. Replaces the profile and the bouts of each fighter. */
const id = z.number().int().positive();
const text = z.string().trim().min(1).max(200);
const count = z.number().int().min(0).max(500);

const bout = z.object({
  date: z.iso.date(),
  opponentName: text,
  /** Id in the data source; ignored when we have no page for that fighter. */
  opponent: id.nullable(),
  eventName: text.nullable(),
  result: z.enum(['win', 'loss', 'draw', 'no_contest']),
  method: z.enum(['decision', 'ko_tko', 'submission', 'dq']).nullable(),
  endRound: z.number().int().min(1).max(30).nullable(),
  endSecond: z.number().int().min(0).max(5400).nullable(),
});

export const fightersImportSchema = z.object({
  fighters: z
    .array(
      z.object({
        sourceId: id,
        nickname: text.nullable(),
        country: text.nullable(),
        birthDate: z.iso.date().nullable(),
        heightInches: z.number().min(48).max(96).nullable(),
        reachInches: z.number().min(48).max(96).nullable(),
        stance: text.nullable(),
        team: text.nullable(),
        gyms: gymsSchema,
        /** Sent without it, the fighter keeps the photo already stored; null removes it. */
        photo: photoSchema.nullish(),
        record: z
          .object({
            wins: count,
            losses: count,
            draws: count,
            noContests: count,
            date: z.iso.date(),
          })
          .nullable(),
        bouts: z.array(bout).max(500),
      }),
    )
    .min(1)
    .max(100),
});

export type FightersImport = z.infer<typeof fightersImportSchema>;
