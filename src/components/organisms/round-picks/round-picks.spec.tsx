import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aCard, aFight, aRound } from '@/modules/fights/testing/in-memory-fight-repository';
import { RoundPicks } from './round-picks';

const cells = (row: RegExp) =>
  within(screen.getByRole('row', { name: row }))
    .getAllByRole('cell')
    .map((cell) => cell.textContent);

describe('RoundPicks', () => {
  it('shows who each judge and our AI judge gave each round to, then the total', () => {
    render(<RoundPicks fight={aFight()} label="Rounds" />);

    expect(screen.getByRole('table', { name: 'Rounds' })).toBeInTheDocument();
    expect(screen.getAllByRole('columnheader').map((c) => c.textContent)).toEqual([
      'Judge',
      'R1',
      'R2',
      'R3',
      'Total',
    ]);
    expect(cells(/^One/)).toEqual(['AAAlves', 'BBBraga', 'BBBraga', '29–28 Braga']);
    expect(cells(/^Our AI judge/)).toEqual(['AAAlves', 'BBBraga', 'AAAlves', '29–28 Alves']);
  });

  it('says when a round or a card is even', () => {
    const even = { judge: 'One', rounds: [{ a: 10, b: 10 }] };

    render(
      <RoundPicks
        fight={aFight({ scorecards: [even], rounds: [aRound(1, null)], ai: null })}
        label="Rounds"
      />,
    );

    expect(cells(/^One/)).toEqual(['–Even', '10–10 Even']);
    expect(screen.queryByRole('row', { name: /AI judge/ })).not.toBeInTheDocument();
  });

  it('leaves a gap for a round nobody scored', () => {
    render(<RoundPicks fight={aFight({ scorecards: [aCard('One', 'ab')] })} label="Rounds" />);

    expect(cells(/^One/)).toEqual(['AAAlves', 'BBBraga', '', '19–19 Even']);
  });
});
