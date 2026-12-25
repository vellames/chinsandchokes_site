import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * On Vercel a plain `'use cache'` is kept by one server instance only, so each new page would run the query again.
 * What reads whole tables goes in the shared cache (`'use cache: remote'`): without it, a crawler going through the
 * fighters fills the database with the same slow queries and the site stops answering.
 */
const ONE_ROW = [
  'getFightEvent',
  'getFight',
  'getFighter',
  'getFighterStyle',
  'getSimilarFighters',
  'getTitleStretches',
];

function plainCached(module: string): string[] {
  const source = readFileSync(join(process.cwd(), 'src/modules', module, 'index.ts'), 'utf8');
  return [...source.matchAll(/async function (\w+)\([^{]*\{\s*'use cache';/g)].map(
    ([, name]) => name!,
  );
}

describe('Cache conventions', () => {
  it('shares between servers every read of whole tables', () => {
    expect(plainCached('fights').sort()).toEqual([...ONE_ROW].sort());
    expect(plainCached('leagues')).toEqual([]);
  });
});
