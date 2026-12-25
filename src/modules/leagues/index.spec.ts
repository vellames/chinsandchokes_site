import { revalidateTag } from 'next/cache';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { aLeague, aLeagueFighter, aLeagueImport } from './testing/league-fixtures';
import { getLeagues, importLeagues } from '.';

const { list, replaceAll } = vi.hoisted(() => ({ list: vi.fn(), replaceAll: vi.fn() }));
vi.mock('next/cache', () => ({ cacheLife: vi.fn(), cacheTag: vi.fn(), revalidateTag: vi.fn() }));
vi.mock('@/infra/database/db', () => ({ db: vi.fn() }));
vi.mock('./infra/prisma-league-repository', () => ({
  PrismaLeagueRepository: class {
    list = list;
  },
}));
vi.mock('./infra/prisma-league-importer', () => ({
  PrismaLeagueImporter: class {
    replaceAll = replaceAll;
  },
}));

describe('leagues module', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('gives the pages the top ten of each division', async () => {
    const fighters = Array.from({ length: 12 }, (_, i) => aLeagueFighter('A', { rank: i + 1 }));
    list.mockResolvedValue([aLeague('PFL', { divisions: [{ name: 'Heavyweight', fighters }] })]);

    const [pfl] = await getLeagues();

    expect(pfl?.divisions[0]?.fighters).toHaveLength(10);
  });

  it('refreshes the pages once an import is stored, and only then', async () => {
    replaceAll.mockResolvedValue({ leagues: 1, fighters: 2, linked: 0 });

    await expect(importLeagues({})).rejects.toThrow();
    expect(revalidateTag).not.toHaveBeenCalled();

    await importLeagues({ asOf: '2026-12-19', leagues: [aLeagueImport] });
    expect(revalidateTag).toHaveBeenCalledWith('leagues', { expire: 0 });
  });
});
