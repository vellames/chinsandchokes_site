import { describe, expect, it } from 'vitest';
import { aFight, aFighter, anElo, aRound } from '../testing/in-memory-fight-repository';
import * as career from './career';
import { aBout, anAnalysed } from '../testing/fighter-fixtures';
import {
  agreementOf,
  averages,
  bestWins,
  divisionOf,
  eloNote,
  eloPoints,
  eloSummary,
  feet,
  movesBetween,
  proRecord,
  recordLine,
  recordsByPromotion,
  timeline,
  waysTo,
} from './career';
import type { AnalysedFight, CareerBout } from './fighter';

const on = (
  date: string,
  over: Parameters<typeof aFight>[0] = {},
  corner: 'a' | 'b' = 'a',
): AnalysedFight => {
  const fight = aFight(over);
  return {
    fight: {
      ...fight,
      event: { ...fight.event, date, ...(over.event && { promotion: over.event.promotion }) },
    },
    corner,
    rounds: fight.rounds,
    elo: null,
  };
};
const bout = (date: string, over: Partial<CareerBout> = {}): CareerBout => ({
  date,
  opponent: { name: 'Cia Costa', shortName: 'Costa', slug: null, country: null, photo: null },
  eventName: 'Local Show 1',
  result: 'win',
  method: 'ko_tko',
  endRound: 1,
  endSecond: 60,
  ...over,
});

describe('records', () => {
  it('reads wins, losses, then draws and no contests only when there are any', () => {
    expect(recordLine({ wins: 16, losses: 1, draws: 0, noContests: 0 }, 'en')).toBe('16–1');
    expect(recordLine({ wins: 36, losses: 19, draws: 1, noContests: 1 }, 'en')).toBe(
      '36–19–1 (1 no contest)',
    );
  });

  it('adds the fights that came after the published record', () => {
    const record = { wins: 10, losses: 2, draws: 0, noContests: 0, date: '2026-06-01' };
    const fights = [
      on('2026-07-01', { winner: 'a' }),
      on('2026-06-01', { winner: 'a' }),
      on('2026-08-01', { method: 'draw', winner: null }),
    ];
    expect(proRecord({ record, fights })).toEqual({ wins: 11, losses: 2, draws: 1, noContests: 0 });
    expect(proRecord({ record: null, fights })).toBeNull();
  });

  it('keeps promotions apart', () => {
    const event = {
      ...aFight().event,
      promotion: { slug: 'contender-series', shortName: 'Contender Series' },
    };
    const fights = [
      on('2026-07-01', { winner: 'a' }),
      on('2026-06-01', { winner: 'b' }),
      on('2025-06-01', { winner: 'a', event }),
    ];
    expect(
      recordsByPromotion(fights).map(({ promotion, record }) => [
        promotion.shortName,
        recordLine(record, 'en'),
      ]),
    ).toEqual([
      ['UFC', '1–1'],
      ['Contender Series', '1–0'],
    ]);
  });
});

describe('timeline', () => {
  it('lists a fight once when the other source has it on the next day, newest first', () => {
    const fights = [on('2026-05-09')];
    const entries = timeline({
      fights,
      bouts: [bout('2026-05-10'), bout('2024-01-01'), bout('2026-06-01')],
    });
    expect(entries.map((e) => [e.kind, e.date])).toEqual([
      ['bout', '2026-06-01'],
      ['fight', '2026-05-09'],
      ['bout', '2024-01-01'],
    ]);
  });
});

describe('numbers', () => {
  it('averages strikes per minute and leaves out what nobody measured', () => {
    const mine = {
      significantLanded: 20,
      significantAttempted: 40,
      takedownsLanded: 1,
      takedownsAttempted: 2,
      controlSeconds: 60,
    };
    const theirs = { significantLanded: 10 };
    const measured = on('2026-05-09', { rounds: [aRound(1, 'a', { a: mine, b: theirs })] });
    const unmeasured = on('1996-05-09', {
      rounds: [
        { ...aRound(1, null, { a: { ...mine, controlSeconds: null }, b: theirs }), seconds: 300 },
      ],
    });
    expect(averages([measured, unmeasured])).toEqual({
      landed: 4,
      absorbed: 2,
      accuracy: 0.5,
      takedowns: 3,
      takedownAccuracy: 0.5,
      control: 0.2,
      minutes: 10,
    });
  });

  it('leaves control out when it was measured in less than half of the time', () => {
    const old = (date: string) =>
      on(date, { rounds: [aRound(1, null, { a: { controlSeconds: null } })] });
    expect(
      averages([
        on('2006-05-27', { rounds: [aRound(1, null)] }),
        old('1994-03-11'),
        old('1994-09-09'),
      ])?.control,
    ).toBeNull();
  });

  it('names the division from the latest fight at a fixed weight', () => {
    expect(
      divisionOf([
        on('2026-05-09', { weightClass: 'Catchweight' }),
        on('2025-05-09', { weightClass: 'Welterweight' }),
      ]),
    ).toBe('Welterweight');
    expect(divisionOf([on('2026-05-09', { weightClass: 'Catchweight' })])).toBe('Catchweight');
    expect(divisionOf([])).toBeNull();
  });

  it('says nothing about a career of a few minutes', () => {
    expect(
      averages([on('2026-05-09', { rounds: [{ ...aRound(1, null), seconds: 200 }] })]),
    ).toBeNull();
    expect(
      averages([on('1996-05-09', { rounds: [{ ...aRound(1, null), seconds: null }] })]),
    ).toBeNull();
  });

  it('counts wins by method and how often the AI judge agreed', () => {
    const fights = [
      on('2026-05-09'),
      on('2026-04-09', {}, 'b'),
      on('2026-03-09', { method: 'submission', winner: 'a', ai: null }),
    ];
    expect(waysTo('win', fights)).toEqual({ ko_tko: 0, submission: 1, decision: 1, dq: 0 });
    expect(waysTo('loss', fights)).toEqual({ ko_tko: 0, submission: 0, decision: 1, dq: 0 });
    expect(agreementOf(fights)).toEqual({ decisions: 2, sameWinner: 0 });
  });

  it('writes heights in feet and inches', () => {
    expect(feet(77)).toBe('6′5″');
    expect(feet(71.6)).toBe('6′0″');
  });
});

describe('Elo', () => {
  // Newest first, as on the profile: a win, a loss, a no contest that didn't count.
  const fights = [
    { ...on('2026-05-09', { winner: 'a' }), elo: { before: 1640, after: 1700 } },
    on('2026-01-09', { method: 'no_contest', winner: null }),
    { ...on('2025-05-09', { winner: 'b' }), elo: { before: 1750, after: 1650 } },
    { ...on('2024-05-09', { winner: 'a' }), elo: { before: 1500, after: 1750 } },
  ];
  const points = eloPoints(fights);
  const rating = {
    elo: 1720,
    asOf: '2026-12-12',
    active: true,
    retired: false,
    division: 'Lightweight',
    divisionRank: 1,
    poundForPoundRank: 1,
  };

  it('lists the nights that counted, oldest first', () => {
    expect(points.map((p) => [p.date, p.elo, p.change, p.result])).toEqual([
      ['2024-05-09', 1750, 250, 'win'],
      ['2025-05-09', 1650, -100, 'loss'],
      ['2026-05-09', 1700, 60, 'win'],
    ]);
  });

  it('finds the moves between fights, by the fight they came after, so the numbers add up', () => {
    const [newest, middle, oldest] = fights
      .filter((f) => f.elo)
      .map((f, i) => ({ ...f, fight: { ...f.fight, id: `f${i}` } })) as [
      AnalysedFight,
      AnalysedFight,
      AnalysedFight,
    ];
    expect([...movesBetween([newest, on('2026-01-01'), middle, oldest])]).toEqual([
      ['f1', { before: 1650, after: 1640 }],
    ]);
    expect(movesBetween([oldest]).size).toBe(0);
  });

  it("shows today's number while active and the last fight's number afterwards", () => {
    expect(eloSummary(rating, points)).toEqual({
      elo: 1720,
      peak: 1750,
      peakDate: '2024-05-09',
      afterLast: 1700,
      lastDate: '2026-05-09',
    });
    expect(eloSummary({ ...rating, active: false }, points)?.elo).toBe(1700);
    expect(eloSummary({ ...rating, elo: 1800 }, points)).toMatchObject({
      peak: 1800,
      peakDate: null,
    });
    expect(eloSummary(rating, [])).toBeNull();
  });

  it('says what the number means for active, new, retired and departed fighters', () => {
    const summary = {
      elo: 1720,
      peak: 1750,
      peakDate: '2024-05-09',
      afterLast: 1700,
      lastDate: '2026-05-09',
    };
    const note = (over: Partial<typeof rating> & { divisionRank?: number | null }, now = summary) =>
      eloNote({ ...rating, ...over }, now, (day) => day, 'en');
    expect(note({})).toBe(
      'Our Elo, fights through 2026-12-12. It was 1700 right after the last fight.',
    );
    expect(note({ divisionRank: null } as never, { ...summary, afterLast: 1720 })).toBe(
      'Our Elo, fights through 2026-12-12. Not ranked yet: that takes three UFC fights.',
    );
    expect(note({ active: false, retired: true })).toBe(
      'Final Elo before retiring, after the fight on 2026-05-09',
    );
    expect(note({ active: false })).toBe(
      'Our Elo after the last fight that counted, on 2026-05-09',
    );
  });
});

describe('bestWins', () => {
  const beat = (name: string, elo: number, winner: 'a' | 'b' | null = 'a') =>
    on('2026-01-01', {
      winner,
      method: winner ? 'ko_tko' : 'draw',
      fighters: { a: aFighter('Ana Alves'), b: aFighter(name) },
      elo: anElo([1500, 1600], [elo, elo - 50]),
    });

  it('ranks the beaten by the Elo they had that night, each one once', () => {
    const wins = bestWins([
      beat('Bia Braga', 1700),
      beat('Cia Costa', 1900),
      beat('Bia Braga', 2000),
      beat('Dani Dias', 1600),
      beat('Eva Elias', 1500),
    ]);
    expect(wins.map((w) => [w.opponent.name, w.opponentElo])).toEqual([
      ['Bia Braga', 2000],
      ['Cia Costa', 1900],
      ['Dani Dias', 1600],
    ]);
  });

  it("leaves out losses, draws and fights that didn't count", () => {
    expect(
      bestWins([
        beat('Bia Braga', 1700, 'b'),
        beat('Cia Costa', 1900, null),
        on('2026-01-01', { winner: 'a', elo: null }),
      ]),
    ).toEqual([]);
  });
});

describe('views', () => {
  const win = anAnalysed();
  const title = anAnalysed({ fight: aFight({ isTitle: true, method: 'ko_tko' }) });
  const loss = anAnalysed({ fight: aFight({ winner: 'a', method: 'submission' }) });
  const entries = career.timeline({
    fights: [win, title, loss],
    bouts: [aBout({ method: 'ko_tko' }), aBout({ date: '2019-01-01', result: 'loss' })],
  });

  it('cuts the career by title fights, finishes and losses, the whole of it first', () => {
    expect(career.views(entries, 'en').map((v) => [v.key, v.label, v.entries.length])).toEqual([
      ['all', 'All', 5],
      ['title', 'Title fights', 1],
      ['finishes', 'Finishes', 3],
      ['losses', 'Losses', 2],
    ]);
  });

  it('leaves out a cut with nothing in it, or with everything', () => {
    const wins = career.timeline({ fights: [win, anAnalysed()], bouts: [] });
    const finishes = career.timeline({ fights: [title], bouts: [] });

    expect(career.views(wins, 'en').map((v) => v.key)).toEqual(['all']);
    expect(career.views(finishes, 'en').map((v) => v.key)).toEqual(['all']);
  });

  const opponentOf = (input: Parameters<typeof career.timeline>[0]) =>
    career.timeline(input).map((item) => career.entryOpponent(item).name)[0];

  it('reads the result and the opponent of a fight here or elsewhere', () => {
    expect(entries.map(career.entryResult)).toContain('loss');
    expect(opponentOf({ fights: [win], bouts: [] })).toBe('Ana Alves');
    expect(opponentOf({ fights: [], bouts: [aBout()] })).toBe('Caio Costa');
  });
});
