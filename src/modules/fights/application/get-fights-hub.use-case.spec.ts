import { describe, expect, it } from 'vitest';
import { aFight, InMemoryFightRepository, UFC } from '../testing/in-memory-fight-repository';
import { GetFightsHubUseCase } from './get-fights-hub.use-case';

const event = (slug: string, date: string) => ({
  slug,
  name: slug,
  date,
  venue: null,
  city: null,
  promotion: UFC,
});

describe('GetFightsHubUseCase', () => {
  it('is empty before the first import', async () => {
    const sut = new GetFightsHubUseCase(new InMemoryFightRepository());

    const hub = await sut.execute();

    expect(hub).toEqual({
      events: [],
      latest: null,
      disagreements: [],
      agreement: { decisions: 0, sameWinner: 0 },
    });
  });

  it('opens on the newest card and counts how often the AI judge agreed', async () => {
    const old = aFight({ event: event('old', '2026-01-01') });
    const recent = aFight({ event: event('new', '2026-02-01'), winner: 'a', aiDisagrees: false });
    const sut = new GetFightsHubUseCase(new InMemoryFightRepository([old, recent]));

    const hub = await sut.execute();

    expect(hub.latest?.fights.map((f) => f.id)).toEqual([recent.id]);
    expect(hub.disagreements.map((f) => f.id)).toEqual([old.id]);
    expect(hub.agreement).toEqual({ decisions: 2, sameWinner: 1 });
  });
});
