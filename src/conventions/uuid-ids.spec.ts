import { describe, expect, it } from 'vitest';
import { parseModels, type PrismaField, readSchema } from './prisma-schema';

/**
 * ID rule: every identifier of ours is a UUID. A table has a UUID primary key named `id`, or, for a
 * row that only exists as a link or as a part of other rows, a key made of UUID references. Every
 * reference to another row (`<entity>Id`) is `String @db.Uuid`. No autoincrement, integer or cuid.
 *
 * Ids that belong to someone else keep the shape their owner gave them: add a column here only when
 * the value is assigned outside our database.
 */
const EXTERNAL_IDS = new Set([
  // The data provider's numeric id, used to match rows on each import.
  'sourceId',
  // The 11-character id YouTube gives a video.
  'youtubeVideoId',
]);

const isReference = (field: PrismaField) => /Id$/.test(field.name) && !EXTERNAL_IDS.has(field.name);

const isUuidColumn = (field: PrismaField) =>
  /^String\??$/.test(field.type) && /@db\.Uuid\b/.test(field.attributes);

describe('ID conventions', () => {
  const models = parseModels(readSchema());

  it.each(models.map((model) => [model.name, model] as const))(
    'model %s has a UUID primary key',
    (_, model) => {
      const single = model.fields.find((field) => /@id\b/.test(field.attributes));
      const composite = model.blockAttributes
        .map((attribute) => /^@@id\(\[([^\]]+)\]\)/.exec(attribute)?.[1])
        .find(Boolean)
        ?.split(',')
        .map((name) => name.trim());

      if (single) {
        expect(single.name === 'id' || isReference(single)).toBe(true);
        expect(isUuidColumn(single)).toBe(true);
      } else {
        const keyFields = (composite ?? []).map((name) =>
          model.fields.find((f) => f.name === name),
        );
        expect(keyFields.length).toBeGreaterThan(1);
        // At least one part ties the row to its owner; the others may be a plain value (a division).
        expect(keyFields.some((field) => field && isUuidColumn(field))).toBe(true);
      }
    },
  );

  it.each(models.map((model) => [model.name, model] as const))(
    'model %s stores every reference as a UUID',
    (_, model) => {
      const invalid = model.fields
        .filter((field) => field.name === 'id' || isReference(field))
        .filter((field) => !isUuidColumn(field))
        .map((field) => `${field.name} ${field.type} ${field.attributes}`.trim());

      expect(invalid).toEqual([]);
    },
  );

  it('never lets the database generate non-UUID ids', () => {
    expect(readSchema()).not.toMatch(/@default\((autoincrement|cuid|nanoid)\(/);
  });
});
