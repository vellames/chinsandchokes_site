import { describe, expect, it } from 'vitest';
import { aCard, aFight, aFighter, anElo, aRound } from '../testing/in-memory-fight-repository';
import {
  careerHeadline,
  closestPeaks,
  disagreementHeadline,
  disagreementText,
  eventHeadline,
  formLine,
  movers,
} from './headlines';

describe('home headlines', () => {
  it('prefers whoever passed the loser, highest on the card, over a bigger climb', () => {
    const climb = aFight({
      winner: 'a',
      position: 3,
      fighters: { a: aFighter('Cia Costa'), b: aFighter('Dora Dias') },
      elo: anElo([1500, 1700], [1500, 1400]),
    });
    const pass = aFight({ winner: 'b', elo: anElo([1600, 1500], [1500, 1550]) });
    const lower = aFight({ ...pass, position: 7, fighters: climb.fighters });
    expect(eventHeadline([lower, climb, pass], 'en')).toBe('Bia Braga just passed Ana Alves');
    expect(eventHeadline([climb], 'en')).toBe('Cia Costa gained 200 points');
    expect(eventHeadline([aFight()], 'en')).toBeNull();
  });

  it('counts the judges who had the winner', () => {
    const three = aFight({
      scorecards: [aCard('One', 'abb'), aCard('Two', 'abb'), aCard('Three', 'abb')],
    });
    expect(disagreementHeadline(three, 'en')).toBe(
      'All three judges had Braga. Our AI judge had Alves.',
    );
    expect(disagreementHeadline(aFight(), 'en')).toBe(
      'Two judges had Braga. Our AI judge had Alves.',
    );
    expect(disagreementHeadline(aFight({ scorecards: [] }), 'en')).toBe(
      'The judges had Braga. Our AI judge had Alves.',
    );
    expect(disagreementHeadline(aFight({ ai: { a: 28, b: 29 } }), 'en')).toBeNull();
  });

  it('points at the round that made the difference', () => {
    const text = disagreementText(
      aFight({
        rounds: [
          aRound(1, 'a'),
          aRound(2, 'b'),
          {
            ...aRound(3, 'a'),
            ai: { winner: 'a', score: { a: 10, b: 9 }, confidence: 0.57, factors: [] },
          },
        ],
      }),
      'en',
    );
    expect(text).toMatch(
      /^Round 3 made the difference\..*Our AI judge gave it to Alves and was only 57% sure\.$/,
    );
    expect(
      disagreementText(aFight({ rounds: [aRound(1, 'b'), aRound(2, 'b'), aRound(3, 'a')] }), 'en'),
    ).toBe('It saw rounds 1 and 3 differently from most of the judges.');
    expect(disagreementText(aFight({ rounds: [aRound(1, 'a')] }), 'en')).toBeNull();
  });

  it("places today's number against the peak", () => {
    const summary = {
      elo: 1700,
      peak: 1750,
      peakDate: '2024-05-09',
      afterLast: 1700,
      lastDate: '2026-05-09',
    };
    expect(careerHeadline(summary, true, (d) => d, 'en')).toBe(
      '50 points below the peak of 2024-05-09',
    );
    expect(careerHeadline({ ...summary, elo: summary.peak - 1 }, true, (d) => d, 'en')).toBe(
      '1 point below the peak of 2024-05-09',
    );
    expect(careerHeadline(summary, false, (d) => d, 'en')).toBe('The peak: 1750, on 2024-05-09');
    expect(
      careerHeadline({ ...summary, elo: 1800, peak: 1800, peakDate: null }, true, (d) => d, 'en'),
    ).toBe('At the highest point of the career');
  });
});

describe('formLine', () => {
  it('says how far a fighter is from the best number of the career', () => {
    expect(formLine(2500, 2500, 'en')).toBe('At the career best');
    expect(formLine(2499, 2500, 'en')).toBe('1 point below the career best');
    expect(formLine(2400, 2500, 'en')).toBe('100 points below the career best');
    // Today's number also moves between fights, so it can sit over the best one after a fight.
    expect(formLine(2510, 2500, 'en')).toBe('At the career best');
  });
});

describe('movers', () => {
  it('lists who gained and who lost the most on a card, biggest first', () => {
    const big = aFight({
      fighters: { a: aFighter('Cia Costa'), b: aFighter('Dora Dias') },
      elo: anElo([1500, 1700], [1600, 1480]),
    });
    const small = aFight({ elo: anElo([1500, 1470], [1500, 1540]) });
    const flat = aFight({
      fighters: { a: aFighter('Eva Esteves'), b: aFighter('Fia Faria') },
      elo: anElo([1500, 1500], [1500, 1500]),
    });

    const { climbs, drops } = movers([small, aFight(), flat, big], 2);

    expect(climbs.map((m) => [m.fighter.name, m.change, m.after, m.fight.id])).toEqual([
      ['Cia Costa', 200, 1700, big.id],
      ['Bia Braga', 40, 1540, small.id],
    ]);
    expect(drops.map((m) => [m.fighter.name, m.change])).toEqual([
      ['Dora Dias', -120],
      ['Ana Alves', -30],
    ]);
  });
});

describe('closestPeaks', () => {
  const peak = (name: string, elo: number) => ({
    fighter: aFighter(name),
    elo,
    date: '2026-01-01',
    eventName: 'UFC 1',
  });

  it('picks the two neighbors on the list with the fewest points between them, the higher first', () => {
    const pair = closestPeaks([
      peak('Ana Alves', 2800),
      peak('Bia Braga', 2700),
      peak('Cia Costa', 2690),
      peak('Dora Dias', 2600),
    ]);

    expect(pair?.map((p) => p.fighter.name)).toEqual(['Bia Braga', 'Cia Costa']);
    expect(closestPeaks([peak('Ana Alves', 2800)])).toBeNull();
  });
});
