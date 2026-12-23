import { describe, expect, it } from 'vitest';
import { ZodError } from 'zod';
import { anOfficialImport, aRatingImport } from '../testing/import-fixtures';
import { InMemoryFightImporter } from '../testing/in-memory-fight-importer';
import { ImportFighterRatingsUseCase } from './import-fighter-ratings.use-case';

describe('ImportFighterRatingsUseCase', () => {
  it('stores valid ratings and counts the changes', async () => {
    const importer = new InMemoryFightImporter();
    const sut = new ImportFighterRatingsUseCase(importer);

    const result = await sut.execute({
      asOf: '2026-12-12',
      official: anOfficialImport,
      fighters: [aRatingImport],
    });

    expect(result).toEqual({ fighters: 1, changes: 1, unknown: [] });
    expect(importer.ratings).toHaveLength(1);
  });

  it('refuses a bad body and stores nothing', async () => {
    const importer = new InMemoryFightImporter();
    const sut = new ImportFighterRatingsUseCase(importer);

    await expect(sut.execute({ asOf: 'yesterday', fighters: [] })).rejects.toBeInstanceOf(ZodError);
    expect(importer.ratings).toEqual([]);
  });
});
