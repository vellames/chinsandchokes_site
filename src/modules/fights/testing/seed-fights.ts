import type { PrismaClient } from '@/generated/prisma/client';
import { ImportFightEventUseCase } from '../application/import-fight-event.use-case';
import { ImportFighterProfilesUseCase } from '../application/import-fighter-profiles.use-case';
import { ImportFighterRatingsUseCase } from '../application/import-fighter-ratings.use-case';
import { PrismaFightImporter } from '../infra/prisma-fight-importer';
import { aBoutImport, aFighterImport, anEventFight, someStats } from './import-fixtures';

/**
 * Two cards, four fighters, for the integration specs. Stored through the real import path, so the
 * importer is tested with every read.
 *
 * UFC 1 (2026-05-09): Ana Alves stops Bia Braga (title fight); Cia Costa takes a split decision over
 * Jiří Procházka, which our AI judge scored the other way. UFC 2 (2026-06-13): Ana Alves beats
 * Jiří Procházka on every card.
 */
const fighter = (sourceId: number, name: string, slug: string) => ({
  sourceId,
  slug,
  name,
  shortName: name.split(' ').at(-1) ?? name,
});
const FIGHTERS = [
  fighter(10, 'Ana Alves', 'ana-alves'),
  fighter(11, 'Bia Braga', 'bia-braga'),
  fighter(12, 'Jiří Procházka', 'jiri-prochazka'),
  fighter(13, 'Cia Costa', 'cia-costa'),
];
const JUDGES = [1, 2, 3].map((sourceId) => ({
  sourceId,
  slug: `judge-${sourceId}`,
  name: `Judge ${sourceId}`,
}));
const PROMOTION = { slug: 'ufc', name: 'Ultimate Fighting Championship', shortName: 'UFC' };

/** Corner a spends a minute on the back of corner b in every round. */
const POSITIONS = {
  distance: 200,
  clinch: 20,
  ground: 80,
  a: {
    control: { clinch: 5, halfGuard: 0, guard: 0, side: 0, back: 60, mount: 0, ground: 10 },
    strikes: { head: 8, body: 1, leg: 1 },
  },
  b: {
    control: { clinch: 0, halfGuard: 0, guard: 0, side: 0, back: 0, mount: 0, ground: 0 },
    strikes: { head: 2, body: 0, leg: 3 },
  },
};

/** Rounds scored 10-9 for the corner in each letter, by our AI judge. */
const rounds = (winners: string) =>
  [...winners].map((winner, i) => ({
    number: i + 1,
    seconds: 300,
    groundSeconds: 0,
    stats: { a: someStats, b: someStats },
    takedowns: [],
    positions: POSITIONS,
    ai: {
      winner,
      a: winner === 'a' ? 10 : 9,
      b: winner === 'a' ? 9 : 10,
      confidence: 0.8,
      factors: ['head strikes'],
    },
  }));
/** One letter per round for each of the three judges, e.g. ['abb', 'abb', 'aba']. */
const scores = (cards: readonly string[]) =>
  cards.flatMap((card, judge) =>
    [...card].map((winner, i) => ({
      judge: judge + 1,
      round: i + 1,
      a: winner === 'a' ? 10 : 9,
      b: winner === 'a' ? 9 : 10,
    })),
  );

export const UFC_1 = {
  event: {
    sourceId: 1,
    slug: 'ufc-1',
    name: 'UFC 1',
    date: '2026-05-09',
    venue: 'T-Mobile Arena',
    city: 'Las Vegas',
    country: 'United States',
    promotion: PROMOTION,
    fights: [
      { ...anEventFight, sourceId: 101, slug: 'alves-vs-braga', a: 10, b: 11, isTitle: true },
      {
        ...anEventFight,
        sourceId: 102,
        slug: 'prochazka-vs-costa',
        position: 2,
        weightClass: 'Light Heavyweight',
        a: 12,
        b: 13,
        method: 'decision_split',
        methodDetail: null,
        winner: 'b',
        endRound: 3,
        endSecond: 300,
        aiTotalA: 29,
        aiTotalB: 28,
        aiDisagrees: true,
        rounds: rounds('aba'),
        scores: scores(['abb', 'abb', 'aba']),
      },
    ],
  },
  fighters: FIGHTERS,
  judges: JUDGES,
};

export const UFC_2 = {
  event: {
    sourceId: 2,
    slug: 'ufc-2',
    name: 'UFC 2',
    date: '2026-06-13',
    venue: null,
    city: null,
    country: null,
    promotion: PROMOTION,
    fights: [
      {
        ...anEventFight,
        sourceId: 201,
        slug: 'alves-vs-prochazka',
        a: 10,
        b: 12,
        method: 'decision_unanimous',
        methodDetail: null,
        endRound: 3,
        endSecond: 300,
        aiTotalA: 30,
        aiTotalB: 27,
        rounds: rounds('aaa'),
        scores: scores(['aaa', 'aaa', 'aaa']),
      },
    ],
  },
  fighters: FIGHTERS.filter((f) => f.sourceId === 10 || f.sourceId === 12),
  judges: JUDGES,
};

/** Ana Alves' profile, and one for a fighter we have no page for (source id 999). */
export const PROFILES = {
  fighters: [
    {
      ...aFighterImport,
      sourceId: 10,
      team: 'Nova União',
      bouts: [{ ...aBoutImport, opponent: 13 }],
    },
    { ...aFighterImport, sourceId: 999, bouts: [] },
  ],
};

const change = (fight: number, before: number, after: number) => ({
  fight,
  before,
  after,
  why: { weight: 50, ahead: null, passed: false },
});
const ranked = (sourceId: number, rating: number, division: string, rank: number, p4p: number) => ({
  sourceId,
  rating,
  active: true,
  retired: false,
  division,
  divisionRank: rank,
  poundForPoundRank: p4p,
});

export const RATINGS = {
  asOf: '2026-06-14',
  official: { asOf: '2026-06-10', ranks: [{ sourceId: 10, division: 'Lightweight', rank: 0 }] },
  fighters: [
    {
      ...ranked(10, 1700, 'Lightweight', 1, 1),
      history: [change(101, 1500, 1600), change(201, 1600, 1700)],
    },
    { ...ranked(11, 1400, 'Lightweight', 2, 3), history: [change(101, 1500, 1400)] },
    {
      ...ranked(12, 1650, 'Light Heavyweight', 1, 2),
      history: [change(102, 1800, 1750), change(201, 1750, 1650)],
    },
    {
      sourceId: 13,
      rating: 1550,
      active: false,
      retired: true,
      division: null,
      divisionRank: null,
      poundForPoundRank: null,
      history: [change(102, 1500, 1550)],
    },
    { ...ranked(999, 1500, 'Lightweight', 3, 4), history: [change(101, 1500, 1500)] },
  ],
};

export async function seedFights(prisma: PrismaClient) {
  const importer = new PrismaFightImporter(prisma);
  const events = new ImportFightEventUseCase(importer);
  return {
    first: await events.execute(UFC_1),
    second: await events.execute(UFC_2),
    profiles: await new ImportFighterProfilesUseCase(importer).execute(PROFILES),
    ratings: await new ImportFighterRatingsUseCase(importer).execute(RATINGS),
  };
}
