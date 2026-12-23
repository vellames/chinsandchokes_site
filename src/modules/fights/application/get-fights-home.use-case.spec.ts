import { describe, expect, it } from 'vitest';
import {
  aFight,
  anElo,
  aRanked,
  InMemoryFightRepository,
  UFC,
} from '../testing/in-memory-fight-repository';
import { GetFightsHomeUseCase } from './get-fights-home.use-case';

const event = (slug: string, date: string) => ({
  slug,
  name: slug,
  date,
  venue: null,
  city: null,
  promotion: UFC,
});

const rated = (date: string, slug: string, over: Parameters<typeof aFight>[0] = {}) =>
  aFight({
    event: event(slug, date),
    aiDisagrees: false,
    elo: anElo([1500, 1450], [1500, 1600]),
    ...over,
  });

describe('GetFightsHomeUseCase', () => {
  it('is empty before the first import', async () => {
    const sut = new GetFightsHomeUseCase(new InMemoryFightRepository());

    await expect(sut.execute()).resolves.toEqual({
      leaders: null,
      rankings: null,
      peaks: [],
      moves: null,
      disagreement: null,
      era: null,
      question: null,
      upset: null,
    });
  });

  it('shows the newest card that has ratings', async () => {
    const [fresh, old] = [rated('2026-03-01', 'fresh', { elo: null }), rated('2026-02-01', 'old')];
    const sut = new GetFightsHomeUseCase(new InMemoryFightRepository([fresh, old]));

    const { moves } = await sut.execute();

    expect(moves?.event.slug).toBe('old');
    expect(moves?.climbs.map((m) => [m.fighter.name, m.change, m.fight.id])).toEqual([
      ['Bia Braga', 100, old.id],
    ]);
    expect(moves?.drops.map((m) => [m.fighter.name, m.change])).toEqual([['Ana Alves', -50]]);
  });

  it("prefers a title fight for the scorecard and doesn't repeat it", async () => {
    const [plain, title] = [aFight(), aFight({ isTitle: true })];
    const sut = new GetFightsHomeUseCase(new InMemoryFightRepository([plain, title]));

    const { disagreement } = await sut.execute();

    expect(disagreement?.feature.id).toBe(title.id);
    expect(disagreement?.more.map((f) => f.id)).toEqual([plain.id]);
  });

  it('lists the leaders and one peak per fighter', async () => {
    const fights = [
      rated('2026-03-01', 'two', { elo: anElo([1450, 1400], [1600, 1700]) }),
      rated('2026-02-01', 'one'),
    ];
    const sut = new GetFightsHomeUseCase(
      new InMemoryFightRepository(fights, [], [aRanked('Bia Braga')]),
    );

    const home = await sut.execute();

    expect(home.leaders?.fighters.map((f) => f.fighter.slug)).toEqual(['bia-braga']);
    expect(home.leaders?.listed).toBe(1);
    expect(home.leaders?.best).toEqual({ 'bia-braga': 1700 });
    expect(home.question?.map((p) => p.fighter.name)).toEqual(['Bia Braga', 'Ana Alves']);
    expect(home.peaks.map((p) => [p.fighter.name, p.elo])).toEqual([
      ['Bia Braga', 1700],
      ['Ana Alves', 1450],
    ]);
  });

  it('finds the longest reign and the win our Elo expected least', async () => {
    const upset = rated('2026-02-01', 'one', { elo: anElo([1900, 1800], [1500, 1650]) });
    const ana = upset.fighters.a;
    const sut = new GetFightsHomeUseCase(
      new InMemoryFightRepository(
        [rated('2026-03-01', 'two'), upset],
        [],
        [],
        [2024, 2025, 2026].map((year) => ({
          year,
          division: 'Lightweight',
          place: 1 as const,
          fighter: ana,
          elo: 1900,
        })),
      ),
    );

    const home = await sut.execute();

    expect(home.upset?.id).toBe(upset.id);
    expect(home.era).toMatchObject({
      division: { slug: 'lightweight', name: 'Lightweight' },
      reign: { fighter: ana, from: 2024, to: 2026, years: 3 },
    });
  });
});
