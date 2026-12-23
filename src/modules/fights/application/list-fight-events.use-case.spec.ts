import { describe, expect, it } from 'vitest';
import { aFight, InMemoryFightRepository, UFC } from '../testing/in-memory-fight-repository';
import { ListFightEventsUseCase } from './list-fight-events.use-case';

const event = (slug: string, date: string) => ({
  slug,
  name: slug,
  date,
  venue: null,
  city: null,
  promotion: UFC,
});

describe('ListFightEventsUseCase', () => {
  it('lists each event once, newest first, with how many fights it has', async () => {
    const sut = new ListFightEventsUseCase(
      new InMemoryFightRepository([
        aFight({ event: event('x', '2025-01-01') }),
        aFight({ event: event('y', '2026-01-01') }),
        aFight({ event: event('y', '2026-01-01') }),
      ]),
    );

    const events = await sut.execute();

    expect(events.map((e) => [e.slug, e.fightCount])).toEqual([
      ['y', 2],
      ['x', 1],
    ]);
  });
});
