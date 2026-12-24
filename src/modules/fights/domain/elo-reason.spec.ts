import { describe, expect, it } from 'vitest';
import { aFight, aFighter, anElo } from '../testing/in-memory-fight-repository';
import { eloReason } from './elo-reason';

const lopes = { a: aFighter('Charles Oliveira'), b: aFighter('Diego Lopes') };
const text = (fight: Parameters<typeof eloReason>[0], corner: 'a' | 'b') =>
  eloReason(fight, corner, 'en')?.sentences.join(' ');

describe('eloReason', () => {
  it('explains an upset by finish from both sides', () => {
    const fight = aFight({
      fighters: lopes,
      method: 'ko_tko',
      winner: 'b',
      elo: anElo([2350, 2258], [2212, 2332], { weight: 98, winnerAhead: true, passed: true }),
    });
    expect(eloReason(fight, 'b', 'en')?.chance).toBeCloseTo(0.41, 2);
    expect(text(fight, 'b')).toBe(
      'Lopes was the underdog by our Elo, so the win was worth more. Lopes was ahead on the stats and got the finish, the kind of win that counts the most. The win was clear, so Lopes also moved ahead of Oliveira.',
    );
    expect(text(fight, 'a')).toContain(
      'Oliveira was the favorite by our Elo, so the loss cost a bit more.',
    );
    expect(text(fight, 'a')).toContain('Oliveira also dropped behind Lopes.');
  });

  it('tells comebacks, one-sided and split decisions apart', () => {
    const of = (
      over: Parameters<typeof aFight>[0],
      weight: number,
      winnerAhead: boolean | null = null,
    ) =>
      text(
        aFight({
          ...over,
          winner: 'a',
          elo: anElo([1800, 1850], [1800, 1750], { weight, winnerAhead }),
        }),
        'a',
      );
    expect(of({ method: 'submission' }, 25, false)).toContain(
      'so it counted as a comeback, which is worth less',
    );
    expect(of({ method: 'submission' }, 55, true)).toContain('close on the stats');
    expect(of({ method: 'decision_unanimous' }, 79)).toContain('almost as much as a finish');
    expect(of({ method: 'decision_unanimous' }, 26)).toContain('The scorecards were close');
    expect(of({ method: 'decision_split' }, 9)).toContain('split decision counts for little');
  });

  it('covers draws, newcomers and numbers that moved the other way', () => {
    const draw = aFight({
      method: 'draw',
      winner: null,
      elo: anElo([1700, 1698], [1500, 1502], { weight: 5 }),
    });
    expect(text(draw, 'a')).toBe(
      'Our Elo expected Alves to win, so a draw costs a little. A draw barely counts.',
    );
    const against = aFight({
      method: 'draw',
      winner: null,
      elo: anElo([1700, 1727], [1500, 1496], { weight: 5 }),
    });
    expect(text(against, 'a')).toContain('they outweighed the fight itself');
    expect(text(against, 'b')).toContain('they outweighed the fight itself');
    const first = aFight({
      winner: 'a',
      elo: anElo([1500, 1600], [1500, 1400], { weight: 50 }, 1),
    });
    expect(text(first, 'a')).toContain('early fights move the number more');
    const odd = aFight({ winner: 'a', elo: anElo([1500, 1490], [1500, 1400], { weight: 9 }) });
    expect(text(odd, 'a')).toContain('outweighed the fight itself');
    expect(text(odd, 'b')).not.toContain('outweighed');
  });

  it("stays silent when the change can't be pinned on one fight", () => {
    expect(eloReason(aFight(), 'a', 'en')).toBeNull();
    expect(
      eloReason(aFight({ elo: { ...anElo([1500, 1600], [1500, 1400]), why: null } }), 'a', 'en'),
    ).toBeNull();
  });
});
