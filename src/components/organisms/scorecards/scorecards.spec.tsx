import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Round } from '@/modules/fights';
import {
  aCard,
  aFight,
  aFighter,
  aRound,
} from '@/modules/fights/testing/in-memory-fight-repository';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { Scorecards } from './scorecards';

/** The cells of one judge, as text: the rounds and then the total. */
function line(judge: string) {
  const row = screen.getByRole('rowheader', { name: judge }).closest('tr');
  if (!row) throw new Error(`no row for ${judge}`);
  return within(row).getAllByRole('cell');
}

const withAi = (round: Round, ai: Partial<NonNullable<Round['ai']>>): Round => ({
  ...round,
  ai: round.ai && { ...round.ai, ...ai },
});

describe('Scorecards', () => {
  it('renders nothing when no round was scored by anyone', () => {
    const fight = aFight({ scorecards: [], rounds: [aRound(1, null)], ai: null });

    const { container } = render(<Scorecards fight={fight} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('links a judge to their page when we have one', () => {
    const cards = [{ ...aCard('One', 'abb'), slug: 'one' }, aCard('Two', 'abb')];

    render(<Scorecards fight={aFight({ scorecards: cards })} />);

    expect(screen.getByRole('link', { name: 'One' })).toHaveAttribute('href', '/judges/one');
    expect(screen.queryByRole('link', { name: 'Two' })).not.toBeInTheDocument();
  });

  it('has a column per round and a row per judge, with ours last', () => {
    render(<Scorecards fight={aFight()} />);

    expect(screen.getAllByRole('columnheader').map((th) => th.textContent)).toEqual([
      'Judge',
      'Round 1R1',
      'Round 2R2',
      'Round 3R3',
      'Total',
    ]);
    expect(screen.getAllByRole('rowheader').map((th) => th.textContent)).toEqual([
      'One',
      'Two',
      'Three',
      'Our AI judge',
      'How sure it is',
    ]);
  });

  it('names who won each round for a judge, with a short name for small screens', () => {
    render(<Scorecards fight={aFight()} />);

    const [first, second] = line('One');

    expect(first).toHaveTextContent('Alves');
    expect(within(first!).getByTitle('Alves')).toHaveTextContent('Alv');
    expect(second).toHaveTextContent('Braga');
    expect(within(second!).getByTitle('Braga')).toHaveTextContent('Bra');
  });

  it('uses more letters when both short names would start the same', () => {
    const fight = aFight({
      fighters: { a: aFighter('Ana Santana'), b: aFighter("Bia Sant'Anna") },
    });

    render(<Scorecards fight={fight} />);

    const [first, second] = line('One');
    expect(within(first!).getByTitle('Santana')).toHaveTextContent('Santa');
    expect(within(second!).getByTitle("Sant'Anna")).toHaveTextContent('SantA');
  });

  it('keeps the usual 10–9 for screen readers only and shows any other score', () => {
    const fight = aFight({
      scorecards: [
        {
          judge: 'One',
          rounds: [
            { a: 10, b: 9 },
            { a: 8, b: 10 },
            { a: 10, b: 10 },
          ],
        },
      ],
    });

    render(<Scorecards fight={fight} />);

    const [first, second, third] = line('One');
    expect(within(first!).getByText('10–9')).toHaveClass('sr-only');
    expect(within(second!).getByText('10–8')).not.toHaveClass('sr-only');
    expect(third).toHaveTextContent('Even');
    expect(within(third!).getByText('10–10')).not.toHaveClass('sr-only');
  });

  it("totals each judge's card with the leader's points first", () => {
    render(<Scorecards fight={aFight()} />);

    expect(line('One').at(-1)).toHaveTextContent('29–28 Braga');
    expect(line('Three').at(-1)).toHaveTextContent('29–28 Alves');
  });

  it('calls a level card even', () => {
    const fight = aFight({
      scorecards: [
        {
          judge: 'One',
          rounds: [
            { a: 10, b: 9 },
            { a: 9, b: 10 },
            { a: 10, b: 10 },
          ],
        },
      ],
    });

    render(<Scorecards fight={fight} />);

    expect(line('One').at(-1)).toHaveTextContent('29–29 Even');
  });

  it('gives the round to the fighter who won it before a point was taken off', () => {
    const fight = aFight({
      deductions: [{ corner: 'a', round: 2, points: 1 }],
      scorecards: [
        {
          judge: 'One',
          rounds: [
            { a: 10, b: 9 },
            { a: 9, b: 9 },
            { a: 9, b: 10 },
          ],
        },
      ],
    });

    render(<Scorecards fight={fight} />);

    const second = line('One')[1];
    expect(second).toHaveTextContent('Alves');
    expect(within(second!).getByText('9–9')).not.toHaveClass('sr-only');
  });

  it('leaves the cell empty for a round a judge did not score', () => {
    const fight = aFight({ scorecards: [aCard('One', 'abb'), aCard('Short', 'ab')] });

    render(<Scorecards fight={fight} />);

    const cells = line('Short');
    expect(cells).toHaveLength(4);
    expect(cells[2]).toBeEmptyDOMElement();
    expect(cells[3]).toHaveTextContent('19–19 Even');
  });

  it("shows our AI judge's rounds, total and how sure it was", () => {
    const fight = aFight({
      rounds: [aRound(1, 'a'), aRound(2, 'b'), withAi(aRound(3, 'a'), { confidence: 0.556 })],
    });

    render(<Scorecards fight={fight} />);

    expect(line('Our AI judge').map((td) => td.textContent)).toEqual([
      'AlvesAlv10–9',
      'BragaBra10–9',
      'AlvesAlv10–9',
      '29–28 AlvesAlv',
    ]);
    expect(line('How sure it is').map((td) => td.textContent)).toEqual(['80%', '80%', '56%', '']);
  });

  it('makes a round our AI judge was unsure about stand out', () => {
    const fight = aFight({
      rounds: [aRound(1, 'a'), withAi(aRound(2, 'b'), { confidence: 0.59 }), aRound(3, 'a')],
    });

    render(<Scorecards fight={fight} />);

    const [sure, unsure] = line('How sure it is');
    expect(unsure).toHaveClass('font-bold');
    expect(sure).not.toHaveClass('font-bold');
  });

  it('has no row for our AI judge when it scored no round', () => {
    const fight = aFight({ ai: null, rounds: [aRound(1, null), aRound(2, null), aRound(3, null)] });

    render(<Scorecards fight={fight} />);

    expect(screen.getAllByRole('rowheader').map((th) => th.textContent)).toEqual([
      'One',
      'Two',
      'Three',
    ]);
    expect(screen.getAllByRole('columnheader')).toHaveLength(5);
  });

  it('leaves out a round nobody scored, like the round of a finish', () => {
    const fight = aFight({
      method: 'ko_tko',
      winner: 'a',
      endRound: 2,
      scorecards: [],
      rounds: [aRound(1, 'a'), aRound(2, null)],
      ai: { a: 10, b: 9 },
    });

    render(<Scorecards fight={fight} />);

    expect(screen.getAllByRole('columnheader').map((th) => th.textContent)).toEqual([
      'Judge',
      'Round 1R1',
      'Total',
    ]);
    expect(screen.getAllByRole('rowheader').map((th) => th.textContent)).toEqual([
      'Our AI judge',
      'How sure it is',
    ]);
  });

  it('leaves our cell empty for a round the judges scored and our AI judge could not', () => {
    const fight = aFight({ rounds: [aRound(1, 'a'), aRound(2, null), aRound(3, 'a')], ai: null });

    render(<Scorecards fight={fight} />);

    const ours = line('Our AI judge');
    expect(ours[1]).toBeEmptyDOMElement();
    expect(ours.at(-1)).toBeEmptyDOMElement();
    expect(line('How sure it is')[1]).toBeEmptyDOMElement();
  });

  it('paints the two corners differently and mutes an even round', () => {
    const fight = aFight({
      scorecards: [
        {
          judge: 'One',
          rounds: [
            { a: 10, b: 9 },
            { a: 9, b: 10 },
            { a: 10, b: 10 },
          ],
        },
      ],
    });

    render(<Scorecards fight={fight} />);

    const [a, b, even] = line('One').map((td) => td.firstElementChild);
    expect(a).toHaveClass('bg-ink');
    expect(b).not.toHaveClass('bg-ink');
    expect(even).toHaveClass('text-muted');
  });

  it("takes its words from the table of the page's language", () => {
    testLocale.set('pt');
    const { common, scorecards } = MESSAGES.pt.fightParts;

    render(<Scorecards fight={aFight()} />);

    expect(screen.getByRole('columnheader', { name: scorecards.judge })).toBeVisible();
    expect(screen.getByRole('columnheader', { name: scorecards.total })).toBeVisible();
    expect(screen.getByRole('rowheader', { name: common.ourAiJudge })).toBeVisible();
  });
});
