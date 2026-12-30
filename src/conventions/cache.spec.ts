import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * On Vercel a plain `'use cache'` is kept by one server instance only, so each new page would run the query again.
 * What reads whole tables goes in the shared cache (`'use cache: remote'`): without it, a crawler going through the
 * fighters fills the database with the same slow queries and the site stops answering.
 */
const ONE_ROW = ['getFightEvent', 'getFight', 'getFighter'];

/** The big lists, and a page that may read one: the page is about the list, or there are few of them. */
const BIG_READ = /(getRankings|getRecords|getEras|getGroupTables|getFighterIndex)\(/;
/** There are thousands of each of these, in sixteen languages: they read the small `getSignposts` instead. */
const MANY_PAGES = ['fighters/[slug]/page.tsx', 'fights/[event]/[fight]/page.tsx'];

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

  it.each(MANY_PAGES)('reads no big list in %s: the shared cache is paid by size', (page) => {
    const source = readFileSync(join(process.cwd(), 'src/app/[locale]', page), 'utf8');

    expect(source).not.toMatch(BIG_READ);
  });
});
