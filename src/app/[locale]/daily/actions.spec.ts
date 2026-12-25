import { beforeEach, describe, expect, it, vi } from 'vitest';
import { playDaily } from '@/modules/fights';
import { guessDaily } from './actions';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  playDaily: vi.fn(),
}));

const INPUT = { day: '2026-12-25', guesses: ['Ana Alves'], locale: 'pt' };

describe('guessDaily', () => {
  beforeEach(() => {
    vi.mocked(playDaily).mockResolvedValue({
      day: '2026-12-25',
      promotion: 'UFC',
      names: ['Ana Alves'],
      rows: [],
      left: 6,
      state: 'playing',
      answer: null,
    });
  });

  it('plays the guesses and answers in the language asked for', async () => {
    const view = await guessDaily(INPUT);

    expect(playDaily).toHaveBeenCalledWith({ day: '2026-12-25', guesses: ['Ana Alves'] });
    expect(view?.dayLabel).toBe('25 de dez. de 2026');
    // The list of names is already in the page.
    expect(view).not.toHaveProperty('names');
  });

  it.each([
    [{ ...INPUT, day: 'today' }],
    [{ ...INPUT, guesses: Array(8).fill('Ana Alves') }],
    [{ ...INPUT, guesses: ['x'.repeat(300)] }],
    [{ ...INPUT, locale: 'xx' }],
    [null],
  ])('refuses %j', async (input) => {
    expect(await guessDaily(input as typeof INPUT)).toBeNull();
    expect(playDaily).not.toHaveBeenCalled();
  });

  it('has nothing for a day with no game', async () => {
    vi.mocked(playDaily).mockResolvedValue(null);

    expect(await guessDaily(INPUT)).toBeNull();
  });
});
