import { describe, expect, it } from 'vitest';
import { aProfile, InMemoryFightRepository } from '../testing/in-memory-fight-repository';
import { FindFighterByNameUseCase } from './find-fighter-by-name.use-case';

describe('FindFighterByNameUseCase', () => {
  const sut = new FindFighterByNameUseCase(
    new InMemoryFightRepository(
      [],
      [
        aProfile('Jean Silva'),
        aProfile('Jean Silva Junior'),
        aProfile('Bruno Silva'),
        { ...aProfile('Bruno Silva'), slug: 'bruno-silva-2' },
      ],
    ),
  );
  const find = async (name: string) => (await sut.execute({ name })).fighter?.slug ?? null;

  it('takes the exact name over longer ones, and a lone partial match', async () => {
    expect(await find('jean silva')).toBe('jean-silva');
    expect(await find('Junior')).toBe('jean-silva-junior');
  });

  it("doesn't guess between namesakes or unknown names", async () => {
    expect(await find('Bruno Silva')).toBeNull();
    expect(await find('Nobody')).toBeNull();
    expect((await sut.execute({ name: 'Bruno Silva' })).choices).toHaveLength(2);
  });
});
