import { describe, expect, it } from 'vitest';
import { ZodError } from 'zod';
import { InMemoryLeagueImporter } from '../testing/in-memory-leagues';
import { aLeagueImport } from '../testing/league-fixtures';
import { ImportLeaguesUseCase } from './import-leagues.use-case';

describe('ImportLeaguesUseCase', () => {
  it('stores valid rankings', async () => {
    const importer = new InMemoryLeagueImporter();
    const body = { asOf: '2026-12-19', leagues: [aLeagueImport] };

    const result = await new ImportLeaguesUseCase(importer).execute(body);

    expect(result).toEqual({ leagues: 1, fighters: 2, linked: 0 });
    expect(importer.stored).toEqual([body]);
  });

  it('refuses a bad body and stores nothing', async () => {
    const importer = new InMemoryLeagueImporter();

    await expect(
      new ImportLeaguesUseCase(importer).execute({ asOf: 'yesterday', leagues: [] }),
    ).rejects.toBeInstanceOf(ZodError);
    expect(importer.stored).toEqual([]);
  });
});
