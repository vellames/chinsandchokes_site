import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aFight, aRound } from '@/modules/fights/testing/in-memory-fight-repository';
import { FightTotals, GroundTime } from './fight-totals';

const row = (label: string) => {
  const cells = within(screen.getByRole('row', { name: new RegExp(`^${label}`) })).getAllByRole(
    'cell',
  );
  return cells.map((cell) => cell.textContent);
};

describe('FightTotals', () => {
  it('adds up the stats of both fighters over the rounds, under their names', () => {
    const rounds = [
      aRound(1, 'a', {
        a: {
          significantLanded: 20,
          headLanded: 12,
          bodyLanded: 5,
          legLanded: 3,
          knockdowns: 1,
          takedownsLanded: 1,
          takedownsAttempted: 4,
          submissionAttempts: 2,
          controlSeconds: 65,
        },
        b: { significantLanded: 8, headLanded: 6, bodyLanded: 1, legLanded: 1, controlSeconds: 5 },
      }),
      aRound(2, 'b', {
        a: {
          significantLanded: 10,
          headLanded: 4,
          bodyLanded: 4,
          legLanded: 2,
          controlSeconds: 30,
        },
        b: {
          significantLanded: 15,
          headLanded: 10,
          bodyLanded: 3,
          legLanded: 2,
          takedownsLanded: 2,
          takedownsAttempted: 2,
          controlSeconds: 120,
        },
      }),
    ];

    render(<FightTotals fight={aFight({ rounds })} />);

    const headers = screen.getAllByRole('columnheader').map((header) => header.textContent);
    expect(headers).toEqual(['Stat', 'Alves', 'Braga']);
    expect(row('Significant strikes')).toEqual(['30', '23']);
    expect(row('Head strikes')).toEqual(['16', '16']);
    expect(row('Body strikes')).toEqual(['9', '4']);
    expect(row('Leg strikes')).toEqual(['5', '3']);
    expect(row('Knockdowns')).toEqual(['1', '0']);
    expect(row('Takedowns')).toEqual(['1 of 4', '2 of 2']);
    expect(row('Submission attempts')).toEqual(['2', '0']);
    expect(row('Control time')).toEqual(['1:35', '2:05']);
  });

  it('leaves control time out when nobody measured it in a round', () => {
    const rounds = [aRound(1, 'a'), aRound(2, 'b', { b: { controlSeconds: null } })];

    render(<FightTotals fight={aFight({ rounds })} />);

    expect(screen.queryByRole('row', { name: /Control time/ })).not.toBeInTheDocument();
    expect(screen.getAllByRole('rowheader')).toHaveLength(7);
  });
});

describe('GroundTime', () => {
  it('renders nothing when the time on the ground is not known', () => {
    const round = { ...aRound(1, 'a'), groundSeconds: null };

    const { container } = render(<GroundTime fight={aFight({ rounds: [round] })} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('shows how much of each round was on the ground', () => {
    const rounds = [
      { ...aRound(1, 'a'), groundSeconds: 75 },
      { ...aRound(2, 'b'), groundSeconds: 0 },
    ];

    render(<GroundTime fight={aFight({ rounds })} />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Time on the ground' }),
    ).toBeInTheDocument();
    const [first, second] = screen.getAllByRole('listitem');
    expect(first).toHaveTextContent('R1');
    expect(first).toHaveTextContent('1:15 of 5:00');
    expect(second).toHaveTextContent('R2');
    expect(second).toHaveTextContent('0:00 of 5:00');
  });

  it('draws the bar in proportion to the round', () => {
    const rounds = [{ ...aRound(1, 'a'), groundSeconds: 75 }];

    const { container } = render(<GroundTime fight={aFight({ rounds })} />);

    expect(container.querySelector('[aria-hidden] > span')).toHaveStyle({ width: '25%' });
  });

  it('skips a round whose length or ground time is unknown', () => {
    const rounds = [
      { ...aRound(1, 'a'), groundSeconds: 60 },
      { ...aRound(2, 'b'), seconds: null },
      { ...aRound(3, 'a'), groundSeconds: null },
    ];

    render(<GroundTime fight={aFight({ rounds })} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByRole('listitem')).toHaveTextContent('R1');
  });

  it('draws an empty bar for a round with no time on the clock', () => {
    const rounds = [{ ...aRound(1, 'a'), seconds: 0, groundSeconds: 0 }];

    const { container } = render(<GroundTime fight={aFight({ rounds })} />);

    expect(container.querySelector('[aria-hidden] > span')).toHaveStyle({ width: '0%' });
    expect(screen.getByRole('listitem')).toHaveTextContent('0:00 of 0:00');
  });
});
