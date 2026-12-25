import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { PrismaClient } from '@/generated/prisma/client';
import { createTestPrisma, resetDatabase } from '@/testing/integration-database';
import { seedFights } from '../testing/seed-fights';
import { PrismaFightRepository } from './prisma-fight-repository';

/** See testing/seed-fights.ts for the two cards these specs read. */
describe('PrismaFightRepository (integration)', () => {
  let prisma: PrismaClient;
  let sut: PrismaFightRepository;

  beforeAll(async () => {
    prisma = createTestPrisma();
    await resetDatabase(prisma);
    await seedFights(prisma);
    sut = new PrismaFightRepository(prisma);
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('events', () => {
    it('lists the events newest first with how many fights each has', async () => {
      const events = await sut.listEvents();

      expect(events.map((e) => [e.slug, e.date, e.fightCount])).toEqual([
        ['ufc-2', '2026-06-13', 1],
        ['ufc-1', '2026-05-09', 2],
      ]);
      expect(events[1]).toMatchObject({
        name: 'UFC 1',
        venue: 'T-Mobile Arena',
        city: 'Las Vegas',
        promotion: { slug: 'ufc', shortName: 'UFC' },
      });
    });

    it('finds one event, and null for an unknown one', async () => {
      await expect(sut.findEvent('ufc-1')).resolves.toMatchObject({ slug: 'ufc-1', fightCount: 2 });
      await expect(sut.findEvent('ufc-99')).resolves.toBeNull();
    });

    it('lists the card of an event, main event first', async () => {
      const card = await sut.listEventFights('ufc-1');

      expect(card.map((f) => f.slug)).toEqual(['alves-vs-braga', 'prochazka-vs-costa']);
      await expect(sut.listEventFights('ufc-99')).resolves.toEqual([]);
    });
  });

  describe('fights', () => {
    const search = async (
      name: string | null,
      filter: Parameters<typeof sut.search>[0]['filter'],
    ) => (await sut.search({ name, filter, limit: 10, offset: 0 })).items.map((f) => f.slug);

    it('searches by filter, newest first', async () => {
      await expect(search(null, 'all')).resolves.toEqual([
        'alves-vs-prochazka',
        'alves-vs-braga',
        'prochazka-vs-costa',
      ]);
      await expect(search(null, 'finishes')).resolves.toEqual(['alves-vs-braga']);
      await expect(search(null, 'decisions')).resolves.toEqual([
        'alves-vs-prochazka',
        'prochazka-vs-costa',
      ]);
      await expect(search(null, 'disagreed')).resolves.toEqual(['prochazka-vs-costa']);
    });

    it('finds a name typed without its accents, on either corner', async () => {
      await expect(search('prochazka', 'all')).resolves.toEqual([
        'alves-vs-prochazka',
        'prochazka-vs-costa',
      ]);
      await expect(search('Procházka', 'finishes')).resolves.toEqual([]);
    });

    it('counts the total apart from the window', async () => {
      const page = await sut.search({ name: null, filter: 'all', limit: 1, offset: 1 });

      expect(page.total).toBe(3);
      expect(page.items.map((f) => f.slug)).toEqual(['alves-vs-braga']);
    });

    it('reads a fight with its rounds, the cards of each judge and the Elo of the night', async () => {
      const fight = await sut.findFight('ufc-1', 'prochazka-vs-costa');

      expect(fight).toMatchObject({
        weightClass: 'Light Heavyweight',
        method: 'decision_split',
        winner: 'b',
        ai: { a: 29, b: 28 },
        aiDisagrees: true,
        fighters: { a: { name: 'Jiří Procházka' }, b: { name: 'Cia Costa' } },
      });
      expect(fight?.rounds.map((r) => [r.number, r.ai?.winner, r.ai?.score])).toEqual([
        [1, 'a', { a: 10, b: 9 }],
        [2, 'b', { a: 9, b: 10 }],
        [3, 'a', { a: 10, b: 9 }],
      ]);
      expect(fight?.scorecards.map((c) => [c.judge, c.slug])).toEqual([
        ['Judge 1', 'judge-1'],
        ['Judge 2', 'judge-2'],
        ['Judge 3', 'judge-3'],
      ]);
      expect(fight?.scorecards[2]?.rounds).toEqual([
        { a: 10, b: 9 },
        { a: 9, b: 10 },
        { a: 10, b: 9 },
      ]);
      expect(fight?.elo).toEqual({
        sides: {
          a: { before: 1800, after: 1750, number: 1 },
          b: { before: 1500, after: 1550, number: 1 },
        },
        why: { weight: 50, winnerAhead: null, passed: false },
      });
    });

    it('returns null for a fight that is not on that card', async () => {
      await expect(sut.findFight('ufc-2', 'prochazka-vs-costa')).resolves.toBeNull();
    });

    it('counts how often our AI judge had the same winner on a decision', async () => {
      await expect(sut.agreement()).resolves.toEqual({ decisions: 2, sameWinner: 1 });
    });

    it('lists every fight of the fighters asked for', async () => {
      const fights = await sut.listFightsOf(['bia-braga', 'cia-costa']);

      expect(fights.map((f) => f.slug)).toEqual(['alves-vs-braga', 'prochazka-vs-costa']);
    });

    it('lists the address of every fight for the sitemap', async () => {
      const index = await sut.listFightIndex();

      expect(index.map((f) => `${f.eventSlug}/${f.slug}`)).toEqual([
        'ufc-2/alves-vs-prochazka',
        'ufc-1/alves-vs-braga',
        'ufc-1/prochazka-vs-costa',
      ]);
      expect(index[0]?.updatedAt).toBeInstanceOf(Date);
    });
  });

  describe('fighters', () => {
    it('reads a profile with the record, the bouts, the fights and the rating', async () => {
      const ana = await sut.findFighter('ana-alves');

      expect(ana).toMatchObject({
        name: 'Ana Alves',
        country: 'Brazil',
        birthDate: '1990-02-28',
        team: 'Nova União',
        record: { wins: 10, losses: 2, draws: 0, noContests: 0, date: '2026-12-22' },
        rating: { elo: 1700, asOf: '2026-06-14', division: 'Lightweight', divisionRank: 1 },
        official: [{ division: 'Lightweight', rank: 0, asOf: '2026-06-10' }],
      });
      expect(ana?.gyms.map((g) => g.name)).toEqual(['Nova União']);
      expect(ana?.bouts).toHaveLength(1);
      expect(ana?.bouts[0]).toMatchObject({
        date: '2020-01-01',
        result: 'win',
        opponent: { slug: 'cia-costa', name: 'Cia Costa' },
      });
      expect(ana?.fights.map((f) => [f.fight.slug, f.corner, f.elo?.after])).toEqual([
        ['alves-vs-prochazka', 'a', 1700],
        ['alves-vs-braga', 'a', 1600],
      ]);
    });

    it('reads a fighter with no profile yet, and null for an unknown one', async () => {
      await expect(sut.findFighter('bia-braga')).resolves.toMatchObject({
        record: null,
        team: null,
        bouts: [],
      });
      await expect(sut.findFighter('nobody')).resolves.toBeNull();
    });

    it('stores and shows a picture that has no credit', async () => {
      const where = { slug: 'bia-braga' };
      await prisma.fighter.update({ where, data: { photoUrl: '/fighters/bia-braga.webp' } });

      const bia = await sut.findFighter('bia-braga');
      await prisma.fighter.update({ where, data: { photoUrl: null } });

      expect(bia?.photo).toEqual({
        url: '/fighters/bia-braga.webp',
        author: null,
        license: null,
        licenseUrl: null,
        sourceUrl: null,
      });
    });

    it('lists fighters in alphabetical order, by first letter or by name', async () => {
      const slugs = async (name: string | null, letter: string | null) =>
        (await sut.searchFighters({ name, letter, limit: 10, offset: 0 })).items.map((f) => f.slug);

      await expect(slugs(null, null)).resolves.toEqual([
        'ana-alves',
        'bia-braga',
        'cia-costa',
        'jiri-prochazka',
      ]);
      await expect(slugs(null, 'c')).resolves.toEqual(['cia-costa']);
      await expect(slugs('prochazka', null)).resolves.toEqual(['jiri-prochazka']);
      await expect(slugs('ALVES', 'c')).resolves.toEqual(['ana-alves']);
    });

    it('lists everyone in short with the best number ever', async () => {
      const roster = await sut.listRoster();

      expect(roster.map((f) => [f.slug, f.team, f.women, f.peak?.elo ?? null])).toEqual([
        ['ana-alves', 'Nova União', false, 1700],
        ['bia-braga', null, false, 1400],
        ['cia-costa', null, false, 1550],
        ['jiri-prochazka', null, false, 1750],
      ]);
      expect(roster[3]?.peak).toEqual({ elo: 1750, date: '2026-05-09', eventName: 'UFC 1' });
    });

    it('lists who has a gym in the history', async () => {
      const gyms = await sut.listGyms();

      expect(gyms.map((g) => g.slug)).toEqual(['ana-alves']);
      expect(gyms[0]?.gyms[0]).toMatchObject({ name: 'Nova União', from: 2005, current: true });
    });

    it('lists every fighter for the sitemap', async () => {
      const index = await sut.listFighterIndex();

      expect(index.map((f) => f.slug)).toEqual([
        'ana-alves',
        'bia-braga',
        'cia-costa',
        'jiri-prochazka',
      ]);
    });
  });

  describe('numbers', () => {
    it('lists every fight in short with the Elo of each corner before it', async () => {
      const outcomes = await sut.listOutcomes();

      expect(outcomes.sort((x, y) => x.weightClass.localeCompare(y.weightClass))).toEqual([
        {
          date: '2026-05-09',
          weightClass: 'Light Heavyweight',
          method: 'decision_split',
          winner: 'b',
          elo: { a: { before: 1800, number: 1 }, b: { before: 1500, number: 1 } },
        },
        expect.objectContaining({ date: '2026-05-09', weightClass: 'Lightweight' }),
        expect.objectContaining({
          date: '2026-06-13',
          elo: { a: { before: 1600, number: 2 }, b: { before: 1750, number: 2 } },
        }),
      ]);
    });
  });

  describe('judges', () => {
    it('lists every round on the cards with the pick of each judge and of our AI judge', async () => {
      const rounds = await sut.listJudgedRounds();

      const read = rounds
        .map((r) => [r.date, r.round, r.picks.map((p) => p.winner).join(''), r.ai] as const)
        .sort((x, y) => `${x[0]}${x[1]}`.localeCompare(`${y[0]}${y[1]}`));
      expect(read).toEqual([
        ['2026-05-09', 1, 'aaa', 'a'],
        ['2026-05-09', 2, 'bbb', 'b'],
        ['2026-05-09', 3, 'bba', 'a'],
        ['2026-06-13', 1, 'aaa', 'a'],
        ['2026-06-13', 2, 'aaa', 'a'],
        ['2026-06-13', 3, 'aaa', 'a'],
      ]);
      expect(rounds[0]?.picks.map((p) => p.judge)).toEqual([
        { slug: 'judge-1', name: 'Judge 1' },
        { slug: 'judge-2', name: 'Judge 2' },
        { slug: 'judge-3', name: 'Judge 3' },
      ]);
      expect(new Set(rounds.map((r) => r.fightId)).size).toBe(2);
    });

    it("gives a judge's total on the decisions that split the cards", async () => {
      const cards = await sut.listSplitCardsOf('judge-3');

      expect(cards.map(({ fight, card }) => [fight.slug, card])).toEqual([
        ['prochazka-vs-costa', { a: 29, b: 28 }],
      ]);
      await expect(sut.listSplitCardsOf('judge-9')).resolves.toEqual([]);
    });
  });

  describe('ratings', () => {
    it('lists the ranked fighters with the last fight and the official rank', async () => {
      const ranked = await sut.listRanked();
      const bySlug = new Map(ranked?.fighters.map((f) => [f.fighter.slug, f]));

      expect(ranked?.asOf).toBe('2026-06-14');
      // Cia Costa is retired and has no rank.
      expect([...bySlug.keys()].sort()).toEqual(['ana-alves', 'bia-braga', 'jiri-prochazka']);
      expect(bySlug.get('ana-alves')).toMatchObject({
        elo: 1700,
        division: 'Lightweight',
        divisionRank: 1,
        poundForPoundRank: 1,
        lastFight: { date: '2026-06-13', change: { before: 1600, after: 1700 } },
        official: [{ division: 'Lightweight', rank: 0 }],
      });
    });

    it('lists the highest Elo each fighter ever reached, best first', async () => {
      const peaks = await sut.listPeaks(3);

      expect(peaks.map((p) => [p.fighter.slug, p.elo, p.date, p.eventName])).toEqual([
        ['jiri-prochazka', 1750, '2026-05-09', 'UFC 1'],
        ['ana-alves', 1700, '2026-06-13', 'UFC 2'],
        ['cia-costa', 1550, '2026-05-09', 'UFC 1'],
      ]);
    });

    it('lists the rated nights of the fighters asked for since a day, oldest first', async () => {
      const all = await sut.listEloSteps(['jiri-prochazka', 'nobody'], '1990-01-01');
      const none = await sut.listEloSteps(['jiri-prochazka'], '2999-01-01');

      expect(all.every((step) => step.slug === 'jiri-prochazka')).toBe(true);
      expect(all.map((step) => step.after).slice(-2)).toEqual([1750, 1650]);
      expect(none).toEqual([]);
    });

    it('finds the highest Elo of the fighters asked for', async () => {
      const peaks = await sut.listPeaksOf(['jiri-prochazka', 'bia-braga', 'nobody']);

      expect(peaks.map((p) => [p.fighter.slug, p.elo]).sort()).toEqual([
        ['bia-braga', 1400],
        ['jiri-prochazka', 1750],
      ]);
    });

    it("picks each year's leader from the last fight of the year, not the best night", async () => {
      const years = await sut.listYearLeaders();

      // Procházka reached 1750 in May but ended the year on 1650, behind Ana Alves.
      expect(years.map((p) => [p.fighter.slug, p.elo, p.date])).toEqual([
        ['ana-alves', 1700, '2026-06-13'],
      ]);
    });

    it('lists the two best of each weight class at the end of the year, by the class of the last fight', async () => {
      const standings = await sut.listYearStandings();

      // Procházka's last fight was at lightweight, so he counts there; Costa is alone at light heavyweight.
      expect(standings.map((s) => [s.year, s.division, s.place, s.fighter.slug, s.elo])).toEqual([
        [2026, 'Light Heavyweight', 1, 'cia-costa', 1550],
        [2026, 'Lightweight', 1, 'ana-alves', 1700],
        [2026, 'Lightweight', 2, 'jiri-prochazka', 1650],
      ]);
    });

    it('keeps the last winner of a title fight in that division after a fight in another one', async () => {
      // Alves won the lightweight title fight in May; say her June fight was up at welterweight.
      const where = { slug: 'alves-vs-prochazka' };
      await prisma.fight.updateMany({ where, data: { weightClass: 'Welterweight' } });
      try {
        const standings = await sut.listYearStandings();

        expect(standings.map((s) => [s.division, s.place, s.fighter.slug, s.elo])).toEqual([
          ['Light Heavyweight', 1, 'cia-costa', 1550],
          ['Lightweight', 1, 'ana-alves', 1700],
          ['Lightweight', 2, 'bia-braga', 1400],
          ['Welterweight', 1, 'jiri-prochazka', 1650],
        ]);
      } finally {
        await prisma.fight.updateMany({ where, data: { weightClass: 'Lightweight' } });
      }
    });

    it('lists who won each title fight', async () => {
      const wins = await sut.listTitleWins();

      expect(wins.map((w) => [w.date, w.division, w.fighter.slug])).toEqual([
        ['2026-05-09', 'Lightweight', 'ana-alves'],
      ]);
    });

    it('lists the wins of the lower Elo, widest gap first', async () => {
      const upsets = await sut.listUpsets(10, 0);

      // Costa (1500) over Procházka (1800), then Alves (1600) over Procházka (1750).
      expect(upsets.map((f) => f.slug)).toEqual(['prochazka-vs-costa', 'alves-vs-prochazka']);
    });

    it('leaves out the upsets over fighters with too few rated nights', async () => {
      const upsets = await sut.listUpsets(10, 1);

      expect(upsets.map((f) => f.slug)).toEqual(['alves-vs-prochazka']);
    });
  });

  describe('closest fights, paths and past rankings', () => {
    const idOf = async (event: string, slug: string) =>
      (await sut.findFight(event, slug))?.id ?? '';

    it('reads who each judge gave each round of a decision to', async () => {
      const decisions = await sut.listJudgedDecisions();

      expect(decisions).toHaveLength(2);
      const split = decisions.find((d) => d.division === 'Light Heavyweight');
      expect(split).toMatchObject({ date: '2026-05-09', isTitle: false });
      expect(split?.rounds).toEqual([
        { picks: ['a', 'a', 'a'], confidence: 0.8 },
        { picks: ['b', 'b', 'b'], confidence: 0.8 },
        { picks: ['b', 'b', 'a'], confidence: 0.8 },
      ]);
    });

    it('lists every win by slug', async () => {
      const wins = await sut.listWins();

      expect(wins.map((w) => `${w.date} ${w.winner} > ${w.loser}`).sort()).toEqual([
        '2026-05-09 ana-alves > bia-braga',
        '2026-05-09 cia-costa > jiri-prochazka',
        '2026-06-13 ana-alves > jiri-prochazka',
      ]);
    });

    it('gets fights by id in the order asked', async () => {
      const [one, two] = [
        await idOf('ufc-2', 'alves-vs-prochazka'),
        await idOf('ufc-1', 'alves-vs-braga'),
      ];

      const fights = await sut.listFightsById([one, '00000000-0000-4000-8000-000000000000', two]);

      expect(fights.map((f) => f.slug)).toEqual(['alves-vs-prochazka', 'alves-vs-braga']);
    });

    it('ranks a division on any day, knowing only what had happened by then', async () => {
      const places = async (day: string, division: string, limit: number | null = null) =>
        (await sut.listStandingsOn([day], division, limit)).map((s) => [
          s.day,
          s.place,
          s.fighter.slug,
          s.elo,
        ]);

      expect(await places('2026-05-08', 'Lightweight')).toEqual([]);
      expect(await places('2026-05-09', 'Lightweight')).toEqual([
        ['2026-05-09', 1, 'ana-alves', 1600],
        ['2026-05-09', 2, 'bia-braga', 1400],
      ]);
      expect(await places('2026-06-13', 'Lightweight', 1)).toEqual([
        ['2026-06-13', 1, 'ana-alves', 1700],
      ]);
      // Eighteen months later nobody is active any more.
      expect(await places('2028-01-01', 'Lightweight')).toEqual([]);
    });

    it('ranks several days at once', async () => {
      const days = ['2026-06-13', '2026-05-09'];

      const standings = await sut.listStandingsOn(days, 'Lightweight', 1);

      expect(standings.map((s) => [s.day, s.elo])).toEqual([
        ['2026-05-09', 1600],
        ['2026-06-13', 1700],
      ]);
    });

    it('says where each fighter is today', async () => {
      const found = await sut.listWhereabouts(['cia-costa', 'ana-alves']);

      expect(found.sort((x, y) => x.slug.localeCompare(y.slug))).toEqual([
        {
          slug: 'ana-alves',
          division: 'Lightweight',
          rank: 1,
          retired: false,
          lastFight: '2026-06-13',
        },
        { slug: 'cia-costa', division: null, rank: null, retired: true, lastFight: '2026-05-09' },
      ]);
    });

    it('sums up what a fan could guess a fighter by', async () => {
      const { promotion, cards } = await sut.listFighterCards();

      expect(promotion).toBe('UFC');
      expect(cards).toHaveLength(4);
      expect(cards.find((c) => c.fighter.slug === 'ana-alves')).toMatchObject({
        division: 'Lightweight',
        born: 1990,
        debut: 2026,
        best: 1700,
        wins: 2,
        fights: 2,
      });
      expect(cards.find((c) => c.fighter.slug === 'jiri-prochazka')).toMatchObject({
        best: 1750,
        wins: 0,
        fights: 2,
      });
    });
  });

  describe('listStyles', () => {
    it('adds up the rounds whose positions were timed, from the side of each fighter', async () => {
      const styles = await sut.listStyles();

      // Six rounds in two fights; the fight without positions doesn't count.
      const ofJiri = styles.find((s) => s.fighter.slug === 'jiri-prochazka');
      expect(styles).toHaveLength(3);
      expect(ofJiri).toMatchObject({
        women: false,
        division: 'Lightweight',
        best: 1750,
        fights: 2,
        distance: 1200,
        clinch: 120,
        ground: 480,
        // Corner a in one fight, corner b in the other.
        control: { clinch: 15, back: 180, ground: 30, mount: 0 },
        controlled: 225,
        strikes: { head: 30, body: 3, leg: 12 },
        significant: { head: 30, body: 0, leg: 0 },
        taken: 45,
      });
    });
  });
});
