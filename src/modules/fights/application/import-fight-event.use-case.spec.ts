import { describe, expect, it } from 'vitest';
import { ZodError } from 'zod';
import { anEventBody } from '../testing/import-fixtures';
import { InMemoryFightImporter } from '../testing/in-memory-fight-importer';
import { ImportFightEventUseCase } from './import-fight-event.use-case';

describe('ImportFightEventUseCase', () => {
  it('stores a valid event and says how many fights it had', async () => {
    const importer = new InMemoryFightImporter();
    const sut = new ImportFightEventUseCase(importer);

    const result = await sut.execute(anEventBody());

    expect(result).toEqual({ fights: 1 });
    expect(importer.events.map((e) => e.event.slug)).toEqual(['ufc-1']);
  });

  it('refuses a bad body and stores nothing', async () => {
    const importer = new InMemoryFightImporter();
    const sut = new ImportFightEventUseCase(importer);

    await expect(sut.execute({ event: { slug: 'Not A Slug' } })).rejects.toBeInstanceOf(ZodError);
    expect(importer.events).toEqual([]);
  });
});
