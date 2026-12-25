import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { LeaderBar } from './leader-bar';

const RUNS = [
  { fighter: aFighter('Bia Braga'), from: 2018, to: 2018, years: 1 },
  { fighter: aFighter('Ana Alves'), from: 2020, to: 2021, years: 2 },
];

describe('LeaderBar', () => {
  it('has one block per run, in its years, and lights the one of the day', () => {
    render(<LeaderBar runs={RUNS} year={2020} />);

    const [bia, ana] = screen.getAllByRole('listitem');
    expect(bia).toHaveTextContent('Bia Braga, 2018');
    expect(bia).toHaveStyle({ gridColumn: '1 / span 1' });
    expect(bia).not.toHaveClass('bg-lime');
    // 2019 had nobody: the bar leaves its place empty.
    expect(ana).toHaveTextContent('Ana Alves, 2020 to 2021');
    expect(ana).toHaveStyle({ gridColumn: '3 / span 2' });
    expect(ana).toHaveClass('bg-lime');
  });

  it('is not there when nobody ever led', () => {
    const { container } = render(<LeaderBar runs={[]} year={2020} />);

    expect(container).toBeEmptyDOMElement();
  });
});
