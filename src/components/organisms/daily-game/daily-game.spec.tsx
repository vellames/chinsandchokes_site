import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '@/i18n/client';
import { CLIENT_MESSAGES } from '@/i18n/messages/client';
import { RECORD_KEY } from '@/lib/daily-record';
import type { DailyView } from '@/lib/daily-view';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { DailyGame } from './daily-game';

const DAY = '2026-12-25';
const row = (name: string, hit = false): DailyView['rows'][number] => ({
  fighter: aFighter(name),
  marks: [
    { label: 'Division', value: 'Lightweight', hit: true, answer: null },
    { label: 'Born', value: '1988', hit, answer: hit ? null : 'higher' },
  ],
});
const START: DailyView = {
  day: DAY,
  kicker: 'Fighter of the day · Dec 25, 2026',
  dayLabel: 'Dec 25, 2026',
  left: 6,
  state: 'playing',
  rows: [],
  answer: null,
};
const ANSWER = { fighter: aFighter('Ana Alves'), facts: '22 wins in 32 UFC fights.' };
/** The server: Ana Alves is the answer, "zzz" is nobody. */
const guess = vi.fn(async ({ guesses }: { guesses: readonly string[] }): Promise<DailyView> => {
  const names = guesses
    .map((g) => (g === 'ana-alves' ? 'Ana Alves' : g === 'bia-braga' ? 'Bia Braga' : g))
    .filter((g) => g !== 'zzz');
  const rows = [...new Set(names)].map((name) => row(name, name === 'Ana Alves'));
  const solved = names.includes('Ana Alves');
  const left = 6 - rows.length;
  const state = solved ? 'solved' : left === 0 ? 'lost' : 'playing';
  return { ...START, rows, left, state, answer: state === 'playing' ? null : ANSWER };
});
const show = () =>
  render(<DailyGame start={START} names={['Ana Alves', 'Bia Braga']} guess={guess} />);
const type = async (name: string) => {
  await userEvent.type(screen.getByRole('combobox', { name: 'Name a fighter' }), name);
  await userEvent.click(screen.getByRole('button', { name: 'Guess' }));
};
const saved = () => JSON.parse(localStorage.getItem(RECORD_KEY) ?? '{}');

describe('DailyGame', () => {
  beforeEach(() => {
    localStorage.clear();
    guess.mockClear();
  });

  it('opens with a blurred drawing, a box and six guesses', () => {
    show();

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Who's the fighter?");
    expect(screen.getByRole('img', { name: /blurred drawing/ })).toHaveAttribute(
      'src',
      `/api/daily/picture/${DAY}/0`,
    );
    expect(screen.getByText('6 guesses left')).toBeInTheDocument();
    expect(guess).not.toHaveBeenCalled();
  });

  it('shows what each guess got right, newest first, and remembers it', async () => {
    show();

    await type('Bia Braga');

    const guesses = within(await screen.findByRole('list', { name: 'Your guesses' }));
    const [first] = guesses.getAllByRole('listitem');
    expect(first).toHaveTextContent('Bia Braga');
    expect(first).toHaveTextContent('Guess 1');
    expect(first).toHaveTextContent(/Lightweight.*right/);
    expect(first).toHaveTextContent(/1988.*the answer is higher/);
    expect(screen.getByText('5 guesses left')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /blurred/ })).toHaveAttribute(
      'src',
      `/api/daily/picture/${DAY}/1`,
    );
    expect(screen.getByRole('combobox')).toHaveValue('');
    expect(saved()).toEqual({ [DAY]: { guesses: ['bia-braga'], state: 'playing' } });

    await type('Cia Costa');

    await waitFor(() =>
      expect(guesses.getAllByRole('listitem')[0]).toHaveTextContent(/Cia Costa.*Guess 2/),
    );
    expect(guess).toHaveBeenLastCalledWith({
      day: DAY,
      guesses: ['bia-braga', 'Cia Costa'],
      locale: 'en',
    });
  });

  it('does not spend a guess on nobody, or on the same fighter', async () => {
    show();

    await type('zzz');
    expect(await screen.findByText(/No fighter called “zzz”/)).toBeInTheDocument();
    expect(screen.getByText('6 guesses left')).toBeInTheDocument();

    await userEvent.clear(screen.getByRole('combobox'));
    await type('Bia Braga');
    await screen.findByText('5 guesses left');
    await type('bia braga');
    expect(await screen.findByText('You already tried bia braga.')).toBeInTheDocument();
    expect(guess).toHaveBeenCalledTimes(2);
  });

  it('keeps the guesses of before when the reader is faster than the server', async () => {
    localStorage.setItem(
      RECORD_KEY,
      JSON.stringify({ [DAY]: { guesses: ['bia-braga'], state: 'playing' } }),
    );
    guess.mockImplementationOnce(() => new Promise(() => {}));
    show();

    await type('Cia Costa');

    expect(await screen.findByText('4 guesses left')).toBeInTheDocument();
    expect(saved()[DAY].guesses).toEqual(['bia-braga', 'cia-costa']);
  });

  it('says a guess is repeated even when it comes from before', async () => {
    localStorage.setItem(
      RECORD_KEY,
      JSON.stringify({ [DAY]: { guesses: ['bia-braga'], state: 'playing' } }),
    );
    guess.mockImplementationOnce(() => new Promise(() => {}));
    show();

    await type('Bia Braga');

    expect(await screen.findByText('You already tried Bia Braga.')).toBeInTheDocument();
    expect(screen.getByText('5 guesses left')).toBeInTheDocument();
  });

  it('shows how a finished game ended, whatever is typed before it is back', async () => {
    const guesses = ['A', 'B', 'C', 'D', 'E', 'F'];
    localStorage.setItem(RECORD_KEY, JSON.stringify({ [DAY]: { guesses, state: 'lost' } }));
    guess.mockImplementationOnce(() => new Promise(() => {}));
    show();

    await type('Ana Alves');

    expect(await screen.findByRole('heading', { level: 1, name: /Ana Alves/ })).toBeVisible();
    expect(guess).toHaveBeenLastCalledWith(expect.objectContaining({ guesses }));
  });

  it('gives the answer, the numbers and a card without the name when solved', async () => {
    localStorage.setItem(
      RECORD_KEY,
      JSON.stringify({ '2026-12-24': { guesses: ['a', 'b'], state: 'solved' } }),
    );
    show();

    await type('Bia Braga');
    await screen.findByText('5 guesses left');
    await type('Ana Alves');

    expect(await screen.findByRole('heading', { level: 1, name: 'Got it in two' })).toBeVisible();
    expect(screen.getByText(/22 wins in 32 UFC fights/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'See every fight' })).toHaveAttribute(
      'href',
      '/fighters/ana-alves',
    );
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
    expect(screen.getByText('2 of 2')).toBeInTheDocument();
    // The clock is read right after the answer is on the page.
    expect(
      await screen.findByRole('heading', { name: /Next fighter in \d+ h \d+ min/ }),
    ).toBeVisible();

    // userEvent puts its own clipboard on `navigator`, so the spy comes after it.
    const user = userEvent.setup();
    const copy = vi.spyOn(navigator.clipboard, 'writeText');
    await user.click(screen.getByRole('button', { name: 'Share your card' }));

    const text = copy.mock.calls[0]?.[0] ?? '';
    expect(text).toContain('Fighter of the day, Dec 25, 2026: 2/6\n🟨⬛\n🟨🟨');
    expect(text).toContain('/daily');
    expect(text).not.toMatch(/alves/i);
    expect(await screen.findByRole('button', { name: 'Card copied' })).toBeInTheDocument();
  });

  it('says who it was after the last guess', async () => {
    localStorage.setItem(
      RECORD_KEY,
      JSON.stringify({ [DAY]: { guesses: ['b', 'c', 'd', 'e', 'f'], state: 'playing' } }),
    );
    show();
    await screen.findByText('1 guess left');

    await type('Bia Braga');

    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('It was Ana Alves');
    expect(saved()[DAY]).toMatchObject({ state: 'lost' });
  });

  it('comes back to the game of today where it was', async () => {
    localStorage.setItem(
      RECORD_KEY,
      JSON.stringify({ [DAY]: { guesses: ['bia-braga'], state: 'playing' } }),
    );

    show();

    expect(await screen.findByText('5 guesses left')).toBeInTheDocument();
    expect(screen.getByText('Bia Braga', { selector: 'b' })).toBeInTheDocument();
  });

  it('says so when the guess did not go through, and keeps what was typed', async () => {
    guess.mockRejectedValueOnce(new Error('offline'));
    show();

    await type('Bia Braga');

    expect(await screen.findByText(/didn't go through/)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveValue('Bia Braga');
  });

  it("speaks the reader's language", () => {
    render(
      <LocaleProvider locale="pt">
        <DailyGame start={START} names={[]} guess={guess} />
      </LocaleProvider>,
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      CLIENT_MESSAGES.pt.daily.title,
    );
  });
});
