/** Valid bodies of the three imports, as the data scripts send them. Specs change one field at a time. */

export const someStats = {
  knockdowns: 0,
  significantLanded: 5,
  significantAttempted: 9,
  headLanded: 5,
  bodyLanded: 0,
  legLanded: 0,
  takedownsLanded: 0,
  takedownsAttempted: 0,
  submissionAttempts: 0,
  controlSeconds: 0,
};
export const anEventFight = {
  sourceId: 1,
  slug: 'a-vs-b',
  position: 1,
  weightClass: 'Lightweight',
  isTitle: false,
  scheduledRounds: 3,
  a: 10,
  b: 11,
  method: 'ko_tko',
  methodDetail: 'Punches',
  winner: 'a',
  endRound: 1,
  endSecond: 58,
  referee: null,
  deductions: [],
  aiTotalA: null,
  aiTotalB: null,
  aiDisagrees: false,
  rounds: [
    {
      number: 1,
      seconds: 58,
      groundSeconds: 0,
      stats: { a: someStats, b: someStats },
      takedowns: [],
      ai: null,
    },
  ],
  scores: [],
};
export const anEventBody = (over: object = {}) => ({
  event: {
    sourceId: 1,
    slug: 'ufc-1',
    name: 'UFC 1',
    date: '2026-05-09',
    venue: null,
    city: null,
    country: null,
    promotion: { slug: 'ufc', name: 'UFC', shortName: 'UFC' },
    fights: [{ ...anEventFight, ...over }],
  },
  fighters: [10, 11].map((sourceId) => ({
    sourceId,
    slug: `f-${sourceId}`,
    name: 'F',
    shortName: 'F',
  })),
  judges: [],
});

export const aBoutImport = {
  date: '2020-01-01',
  opponentName: 'Cia Costa',
  opponent: null,
  eventName: null,
  result: 'win',
  method: null,
  endRound: null,
  endSecond: null,
};
export const aFighterImport = {
  sourceId: 1,
  nickname: null,
  country: 'Brazil',
  birthDate: '1990-02-28',
  heightInches: 71,
  reachInches: 74.5,
  stance: 'Orthodox',
  team: null,
  gyms: [{ name: 'Nova União', from: 2005, to: null, current: true, main: true, seen: null }],
  record: { wins: 10, losses: 2, draws: 0, noContests: 0, date: '2026-12-22' },
  bouts: [aBoutImport],
};

export const aRatingImport = {
  sourceId: 1,
  rating: 2566,
  active: true,
  retired: false,
  division: 'Bantamweight',
  divisionRank: 1,
  poundForPoundRank: 5,
  history: [
    { fight: 10, before: 1500, after: 1656, why: { weight: 79, ahead: null, passed: true } },
  ],
};
export const anOfficialImport = {
  asOf: '2026-12-12',
  ranks: [{ sourceId: 1, division: 'Bantamweight', rank: 0 }],
};
