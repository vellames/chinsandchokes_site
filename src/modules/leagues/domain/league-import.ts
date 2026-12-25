import { z } from 'zod';
import { isValidSlug } from '@/core/slug';

/** Rankings as referee_model/src/ranking_ligas/export.py writes them. Replaces every promotion at once. */
const text = z.string().trim().min(1).max(120);
const count = z.number().int().min(0).max(1000);

const row = z.object({
  /** The data provider's number; null for a fighter it has no page for. */
  sourceId: z.number().int().positive().nullable(),
  name: text,
  country: text.nullable(),
  division: text,
  rank: z.number().int().positive(),
  elo: z.number().int().min(0).max(5000),
  margin: z.number().int().positive().max(2000),
  wins: count,
  losses: count,
  draws: count,
  lastFight: z.iso.date(),
});

const league = z
  .object({
    slug: z.string().refine(isValidSlug, 'Not a valid slug'),
    name: text,
    shortName: text,
    test: z.object({
      fights: z.number().int().positive(),
      favoriteWon: z.number().int().min(0),
      since: z.number().int().min(1990).max(2100),
    }),
    ranks: z.array(row).min(1).max(1000),
  })
  .refine(({ test }) => test.favoriteWon <= test.fights, 'More right than fights tested')
  .refine(
    ({ ranks }) => new Set(ranks.map((r) => `${r.division}|${r.rank}`)).size === ranks.length,
    'Two fighters in the same place',
  );

export const leaguesImportSchema = z.object({
  asOf: z.iso.date(),
  leagues: z
    .array(league)
    .min(1)
    .max(20)
    .refine((all) => new Set(all.map((l) => l.slug)).size === all.length, 'A repeated promotion'),
});

export type LeaguesImport = z.infer<typeof leaguesImportSchema>;
