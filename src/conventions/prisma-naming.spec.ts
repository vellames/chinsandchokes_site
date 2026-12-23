import { describe, expect, it } from 'vitest';
import { parseModels, readSchema } from './prisma-schema';

/**
 * Database naming rule: tables (models) in PascalCase, columns (fields) in camelCase, and the
 * database uses exactly those names (no @map / @@map renaming).
 */
const PASCAL_CASE = /^[A-Z][a-zA-Z0-9]*$/;
const CAMEL_CASE = /^[a-z][a-zA-Z0-9]*$/;

describe('Prisma schema naming conventions', () => {
  const schema = readSchema();
  const models = parseModels(schema);

  it('defines at least one model', () => {
    expect(models.length).toBeGreaterThan(0);
  });

  it.each(models.map((model) => [model.name, model] as const))(
    'model %s uses PascalCase',
    (_, model) => {
      expect(model.name).toMatch(PASCAL_CASE);
    },
  );

  it.each(models.map((model) => [model.name, model] as const))(
    'model %s uses camelCase fields',
    (_, model) => {
      const invalid = model.fields.map((f) => f.name).filter((name) => !CAMEL_CASE.test(name));

      expect(invalid).toEqual([]);
    },
  );

  it('does not rename tables or columns with @map / @@map', () => {
    expect(schema).not.toMatch(/@@?map\(/);
  });
});
