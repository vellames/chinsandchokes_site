import { describe, expect, it } from 'vitest';
import { ZodError } from 'zod';
import { aFighterImport } from '../testing/import-fixtures';
import { InMemoryFightImporter } from '../testing/in-memory-fight-importer';
import { ImportFighterProfilesUseCase } from './import-fighter-profiles.use-case';

describe('ImportFighterProfilesUseCase', () => {
  it('stores valid profiles', async () => {
    const importer = new InMemoryFightImporter();
    const sut = new ImportFighterProfilesUseCase(importer);

    const result = await sut.execute({ fighters: [aFighterImport] });

    expect(result).toEqual({ fighters: 1, unknown: [] });
    expect(importer.profiles).toHaveLength(1);
  });

  it('refuses a bad body and stores nothing', async () => {
    const importer = new InMemoryFightImporter();
    const sut = new ImportFighterProfilesUseCase(importer);

    await expect(sut.execute({ fighters: [{ sourceId: 'one' }] })).rejects.toBeInstanceOf(ZodError);
    expect(importer.profiles).toEqual([]);
  });
});
