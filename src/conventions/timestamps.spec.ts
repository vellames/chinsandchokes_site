import { describe, expect, it } from 'vitest';
import { parseModels, readSchema } from './prisma-schema';

/**
 * Timestamp rules:
 * - every table has `createdAt DateTime @default(now())` and `updatedAt DateTime @updatedAt`;
 * - every `DateTime` column is either an instant, `timestamptz` (`@db.Timestamptz(3)`), stored in
 *   UTC whatever the session time zone, or a calendar day, `date` (`@db.Date`, no time and no time
 *   zone: the day of an event, a birthday). A naive `timestamp` (Prisma's default) is never allowed.
 */
describe('Timestamp conventions', () => {
  const models = parseModels(readSchema());

  it.each(models.map((model) => [model.name, model] as const))(
    'model %s has createdAt and updatedAt',
    (_, model) => {
      const field = (name: string) => model.fields.find((f) => f.name === name);
      const createdAt = field('createdAt');
      const updatedAt = field('updatedAt');

      expect(createdAt?.type).toBe('DateTime');
      expect(createdAt?.attributes).toMatch(/@default\(now\(\)\)/);
      expect(updatedAt?.type).toBe('DateTime');
      expect(updatedAt?.attributes).toMatch(/@updatedAt\b/);
    },
  );

  it.each(models.map((model) => [model.name, model] as const))(
    'model %s stores every DateTime as timestamptz (instant) or date (calendar day)',
    (_, model) => {
      const naive = model.fields
        .filter((field) => /^DateTime\??$/.test(field.type))
        .filter((field) => !/@db\.(?:Timestamptz\(3\)|Date\b)/.test(field.attributes))
        .map((field) => field.name);

      expect(naive).toEqual([]);
    },
  );
});
