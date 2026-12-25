import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Round } from '@/modules/fights';
import { aRound } from '@/modules/fights/testing/in-memory-fight-repository';
import { TakedownTimeline } from './takedown-timeline';

const NAMES = { a: 'Alves', b: 'Braga' };
const TAKEDOWNS = [
  { corner: 'a', second: 65, landed: true },
  { corner: 'b', second: 200, landed: false },
] as const;

const show = (extra: Partial<Round> = {}) =>
  render(
    <TakedownTimeline
      round={{ ...aRound(1, 'a'), takedowns: TAKEDOWNS, ...extra }}
      names={NAMES}
    />,
  );

/** The attempts of one fighter, as a screen reader reads them. */
const attempts = (name: string) =>
  within(screen.getByRole('list', { name }))
    .getAllByRole('listitem')
    .map((item) => item.textContent);

/** The times written under the marks, which are drawn for the eye only. */
const times = (name: string) =>
  within(screen.getByRole('list', { name }))
    .getAllByRole('listitem')
    .map((item) => item.querySelector('[data-time]')?.textContent ?? null);

describe('TakedownTimeline', () => {
  it('says it shows attempts, not only the takedowns that landed', () => {
    show();

    expect(screen.getByText('Takedown attempts, minute by minute')).toBeInTheDocument();
  });

  it('gives each fighter a line with their own attempts', () => {
    show();

    expect(attempts('Alves')).toEqual([expect.stringContaining('1:05: Alves, landed')]);
    expect(attempts('Braga')).toEqual([expect.stringContaining('3:20: Braga, stopped')]);
  });

  it('counts how many attempts of each fighter landed', () => {
    show({
      takedowns: [
        { corner: 'a', second: 20, landed: true },
        { corner: 'a', second: 90, landed: false },
        { corner: 'a', second: 200, landed: false },
      ],
    });

    expect(screen.getByText('Landed 1 of 3')).toBeInTheDocument();
    expect(screen.getByText('No attempts')).toBeInTheDocument();
    expect(screen.queryByRole('list', { name: 'Braga' })).not.toBeInTheDocument();
  });

  it('tells a takedown that landed from a stopped one by the symbol, not only by the color', () => {
    show();

    expect(screen.getByTitle('1:05 Alves, landed')).toHaveAttribute('data-landed', 'true');
    expect(screen.getByTitle('3:20 Braga, stopped')).toHaveAttribute('data-landed', 'false');
    const [landed, stopped] = ['1:05 Alves, landed', '3:20 Braga, stopped'].map((title) =>
      screen.getByTitle(title).querySelector('path')?.getAttribute('d'),
    );
    expect(landed).not.toBe(stopped);
  });

  it('explains both symbols in the key', () => {
    show();

    expect(screen.getByText('Landed')).toBeInTheDocument();
    expect(screen.getByText('Stopped')).toBeInTheDocument();
  });

  it('places each mark along the five minutes', () => {
    show({
      takedowns: [
        { corner: 'a', second: 0, landed: true },
        { corner: 'b', second: 150, landed: true },
        { corner: 'b', second: 300, landed: false },
      ],
    });

    expect(screen.getByTitle('0:00 Alves, landed')).toHaveStyle({ left: '0%' });
    expect(screen.getByTitle('2:30 Braga, landed')).toHaveStyle({ left: '50%' });
    expect(screen.getByTitle('5:00 Braga, stopped')).toHaveStyle({ left: '100%' });
  });

  it('writes the time under a mark, unless it would touch the time before it', () => {
    show({
      takedowns: [
        { corner: 'a', second: 60, landed: false },
        { corner: 'a', second: 70, landed: false },
        { corner: 'b', second: 75, landed: false },
        { corner: 'a', second: 130, landed: true },
      ],
    });

    expect(times('Alves')).toEqual(['1:00', null, '2:10']);
    expect(times('Braga')).toEqual(['1:15']);
  });

  it('says when the fight ended if the round was cut short', () => {
    show({ seconds: 150, takedowns: TAKEDOWNS.slice(0, 1) });

    expect(screen.getByText('The fight ended at 2:30')).toBeInTheDocument();
  });

  it('says nothing about the end of a full round', () => {
    show();

    expect(screen.queryByText(/^The fight ended/)).not.toBeInTheDocument();
  });

  it.each([
    ['the timeline does not match the official count', { takedowns: null }],
    ['nobody tried a takedown', { takedowns: [] }],
    ['we do not know how long the round lasted', { seconds: null }],
    ['the round was longer than five minutes', { seconds: 600 }],
  ])('is left out when %s', (_, extra) => {
    show(extra);

    expect(screen.queryByRole('figure')).not.toBeInTheDocument();
  });
});
