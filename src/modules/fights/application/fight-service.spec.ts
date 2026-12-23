import { describe, expect, it } from 'vitest';
import {
  InMemoryFightRepository,
  UFC,
  aFight,
  aFighter,
  anElo,
  aProfile,
  aRanked,
} from '../testing/in-memory-fight-repository';
import {
  FIGHT_PAGE_SIZE,
  createFightService,
  parseFilter,
  parseLetter,
  parseName,
  yearsOf,
} from './fight-service';

const service = (...fights: ReturnType<typeof aFight>[]) =>
  createFightService({ repository: new InMemoryFightRepository(fights) });
const event = (slug: string, date: string) => ({
  slug,
  name: slug,
  date,
  venue: null,
  city: null,
  promotion: UFC,
});

describe('getHub', () => {
  it('is empty before the first import', async () => {
    const hub = await service().getHub();
    expect(hub.latest).toBeNull();
    expect(await service().getHome()).toEqual({
      leaders: null,
      rankings: null,
      peaks: [],
      moves: null,
      disagreement: null,
    });
  });

  it('opens on the newest card and counts how often the AI judge agreed', async () => {
    const old = aFight({ event: event('old', '2026-01-01') });
    const recent = aFight({ event: event('new', '2026-02-01'), winner: 'a', aiDisagrees: false });
    const hub = await service(old, recent).getHub();
    expect(hub.latest?.fights.map((f) => f.id)).toEqual([recent.id]);
    expect(hub.disagreements.map((f) => f.id)).toEqual([old.id]);
    expect(hub.agreement).toEqual({ decisions: 2, sameWinner: 1 });
  });
});

describe('getHome', () => {
  const rated = (date: string, slug: string, over: Parameters<typeof aFight>[0] = {}) =>
    aFight({
      event: event(slug, date),
      aiDisagrees: false,
      elo: anElo([1500, 1450], [1500, 1600]),
      ...over,
    });

  it('shows the newest card that has ratings', async () => {
    const [fresh, old] = [rated('2026-03-01', 'fresh', { elo: null }), rated('2026-02-01', 'old')];
    const { moves } = await service(fresh, old).getHome();
    expect([moves?.event.slug, moves?.top.map((f) => f.id)]).toEqual(['old', [old.id]]);
  });

  it("prefers a title fight for the scorecard and doesn't repeat it", async () => {
    const [plain, title] = [aFight(), aFight({ isTitle: true })];
    const { disagreement } = await service(plain, title).getHome();
    expect(disagreement?.feature.id).toBe(title.id);
    expect(disagreement?.more.map((f) => f.id)).toEqual([plain.id]);
  });

  it('lists the leaders and one peak per fighter', async () => {
    const fights = [
      rated('2026-03-01', 'two', { elo: anElo([1450, 1400], [1600, 1700]) }),
      rated('2026-02-01', 'one'),
    ];
    const repository = new InMemoryFightRepository(fights, [], [aRanked('Bia Braga')]);
    const home = await createFightService({ repository }).getHome();
    expect(home.leaders?.fighters.map((f) => f.fighter.slug)).toEqual(['bia-braga']);
    expect(home.peaks.map((p) => [p.fighter.name, p.elo])).toEqual([
      ['Bia Braga', 1700],
      ['Ana Alves', 1450],
    ]);
  });
});

describe('getFight and getEvent', () => {
  it('returns the rest of the card, and null for unknown or malformed addresses', async () => {
    const [one, two] = [aFight(), aFight()];
    const svc = service(one, two);
    expect((await svc.getFight('ufc-1', one.slug))?.more.map((f) => f.id)).toEqual([two.id]);
    expect(await svc.getFight('ufc-1', 'missing')).toBeNull();
    expect(await svc.getFight('../etc', one.slug)).toBeNull();
    expect(await svc.getEvent('nope')).toBeNull();
    expect((await svc.getEvent('ufc-1'))?.fights).toHaveLength(2);
  });
});

describe('search', () => {
  it('combines name and filter, and refuses pages past the end', async () => {
    const finish = aFight({
      method: 'ko_tko',
      aiDisagrees: false,
      fighters: { a: aFighter('Max Holloway'), b: aFighter('Rob Font') },
    });
    const svc = service(finish, ...Array.from({ length: FIGHT_PAGE_SIZE }, () => aFight()));
    expect((await svc.search('holloway', 'finishes', 1))?.items.map((f) => f.id)).toEqual([
      finish.id,
    ]);
    expect((await svc.search('holloway', 'decisions', 1))?.total).toBe(0);
    expect((await svc.search(null, 'all', 2))?.items).toHaveLength(1);
    expect(await svc.search(null, 'all', 3)).toBeNull();
  });

  it('cleans up what people type', () => {
    expect(parseName('  max   holloway ')).toBe('max holloway');
    expect(parseName('   ')).toBeNull();
    expect(parseName('x'.repeat(500))).toHaveLength(60);
    expect(parseFilter('finishes')).toBe('finishes');
    expect(parseFilter('drop table')).toBe('all');
  });
});

describe('fighters', () => {
  const svc = createFightService({
    repository: new InMemoryFightRepository([], [aProfile('Bia Braga'), aProfile('Ana Alves')]),
  });

  it('finds one by address and lists them by name or first letter', async () => {
    expect((await svc.getFighter('ana-alves'))?.name).toBe('Ana Alves');
    await expect(svc.getFighter('../secrets')).resolves.toBeNull();
    expect((await svc.searchFighters(null, null, 1))?.items.map((f) => f.name)).toEqual([
      'Ana Alves',
      'Bia Braga',
    ]);
    expect((await svc.searchFighters('braga', null, 1))?.total).toBe(1);
    expect((await svc.searchFighters(null, 'a', 1))?.total).toBe(1);
    await expect(svc.searchFighters(null, null, 2)).resolves.toBeNull();
  });

  it('only takes one plain letter', () => {
    expect([
      parseLetter('b'),
      parseLetter('B'),
      parseLetter('ab'),
      parseLetter(['b']),
      parseLetter(undefined),
    ]).toEqual(['b', null, null, null, null]);
  });
});

describe('findByName', () => {
  const repository = new InMemoryFightRepository(
    [],
    [
      aProfile('Jean Silva'),
      aProfile('Jean Silva Junior'),
      aProfile('Bruno Silva'),
      { ...aProfile('Bruno Silva'), slug: 'bruno-silva-2' },
    ],
  );
  const find = async (name: string) =>
    (await createFightService({ repository }).findByName(name)).fighter?.slug ?? null;

  it('takes the exact name over longer ones, and a lone partial match', async () => {
    expect(await find('jean silva')).toBe('jean-silva');
    expect(await find('Junior')).toBe('jean-silva-junior');
  });

  it("doesn't guess between namesakes or unknown names", async () => {
    expect(await find('Bruno Silva')).toBeNull();
    expect(await find('Nobody')).toBeNull();
    expect(
      (await createFightService({ repository }).findByName('Bruno Silva')).choices,
    ).toHaveLength(2);
  });
});

describe('getRecords', () => {
  it('lists upsets widest gap first and ignores favorites, draws and newcomers', async () => {
    const small = aFight({ winner: 'a', elo: anElo([1500, 1600], [1600, 1500]) });
    const big = aFight({ winner: 'b', elo: anElo([2000, 1800], [1500, 1700]) });
    const others = [
      aFight({ winner: 'a', elo: anElo([1700, 1710], [1500, 1490]) }),
      aFight({ winner: null, method: 'draw', elo: anElo([1700, 1690], [1500, 1510]) }),
      aFight({ winner: 'a', elo: anElo([1500, 1700], [2100, 1900], {}, 3) }),
      aFight({ winner: 'a', elo: null }),
    ];
    const { upsets } = await service(small, ...others, big).getRecords();
    expect(upsets.map((f) => f.id)).toEqual([big.id, small.id]);
  });
});

describe('the best Elo of each year', () => {
  it("reads each fighter's last fight of the year, not the best night", async () => {
    const night = (date: string, a: number, b: number) =>
      aFight({ event: event(date, date), elo: anElo([1500, a], [1500, b]) });
    const { years } = await service(
      night('2024-03-01', 1900, 1500),
      night('2024-11-01', 1600, 1700),
      night('2025-02-01', 1800, 1650),
    ).getRecords();
    expect(years.map(({ date, elo }) => [date, elo])).toEqual([
      ['2025-02-01', 1800],
      ['2024-11-01', 1700],
    ]);
  });
});

describe('yearsOf', () => {
  it('lists each year once', async () => {
    const events = await service(
      aFight({ event: event('x', '2025-01-01') }),
      aFight({ event: event('y', '2026-01-01') }),
      aFight({ event: event('z', '2026-02-01') }),
    ).getEvents();
    expect(yearsOf(events)).toEqual(['2026', '2025']);
  });
});
