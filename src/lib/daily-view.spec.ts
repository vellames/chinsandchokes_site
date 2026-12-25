import { describe, expect, it } from 'vitest';
import type { PlayDailyOutput } from '@/modules/fights';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { dailyView } from './daily-view';

const GAME: PlayDailyOutput = {
  day: '2026-12-25',
  promotion: 'UFC',
  names: ['Ana Alves'],
  left: 5,
  state: 'playing',
  answer: null,
  rows: [
    {
      fighter: aFighter('Bia Braga'),
      marks: [
        { trait: 'division', value: 'Lightweight', hit: true, answer: null },
        { trait: 'country', value: 'Brazil', hit: false, answer: null },
        { trait: 'stance', value: 'Southpaw', hit: false, answer: null },
        { trait: 'born', value: null, hit: false, answer: null },
        { trait: 'debut', value: 2017, hit: false, answer: 'lower' },
        { trait: 'best', value: 2442, hit: false, answer: 'higher' },
      ],
    },
  ],
};

describe('dailyView', () => {
  it('names every trait and writes every value for the reader', () => {
    const view = dailyView(GAME, 'en');

    expect(view.rows[0]?.marks.map((m) => [m.label, m.value, m.hit, m.answer])).toEqual([
      ['Division', 'Lightweight', true, null],
      ['Country', 'Brazil', false, null],
      ['Stance', 'Southpaw', false, null],
      ['Born', '?', false, null],
      ['UFC debut', '2017', false, 'lower'],
      ['Best Elo', '2442', false, 'higher'],
    ]);
    expect(view).toMatchObject({ day: '2026-12-25', dayLabel: 'Dec 25, 2026', answer: null });
  });

  it("translates what isn't a name", () => {
    const [division, country] = dailyView(GAME, 'pt').rows[0]?.marks ?? [];

    expect([division?.value, country?.value]).toEqual(['Peso-leve', 'Brasil']);
  });

  it('shows the answer only when the game gives it', () => {
    const fighter = aFighter('Ana Alves');
    const card = {
      fighter,
      division: 'Lightweight',
      stance: null,
      born: null,
      debut: 2011,
      best: 2446,
      wins: 22,
      fights: 32,
    };

    expect(dailyView({ ...GAME, state: 'solved', answer: card }, 'en').answer).toEqual({
      fighter,
      facts: '22 wins in 32 UFC fights. Best Elo: 2446.',
    });
  });
});
