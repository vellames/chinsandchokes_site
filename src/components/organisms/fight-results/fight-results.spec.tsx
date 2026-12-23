import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Round } from '@/modules/fights';
import { aFight, aRound } from '@/modules/fights/testing/in-memory-fight-repository';
import { FightResults } from './fight-results';

/** A round our AI judge gave to corner a, this sure of it (0.5 to 1). */
const aRoundSure = (number: number, confidence: number): Round => {
  const round = aRound(number, 'a');
  return { ...round, ai: round.ai && { ...round.ai, confidence } };
};

describe('FightResults', () => {
  it('shows the official winner, how it ended and the totals of the judges', () => {
    render(<FightResults fight={aFight()} officialTotals="29–28, 29–28, 28–29" />);

    expect(screen.getByText('Official result')).toBeInTheDocument();
    expect(screen.getByText('Braga wins')).toBeInTheDocument();
    expect(screen.getByText('Split decision: 29–28, 29–28, 28–29')).toBeInTheDocument();
  });

  it('shows only how it ended when there are no official totals', () => {
    render(
      <FightResults fight={aFight({ method: 'ko_tko', endRound: 2 })} officialTotals={null} />,
    );

    expect(screen.getByText('KO/TKO in round 2')).toBeInTheDocument();
  });

  it('says draw, and nothing more, when nobody won', () => {
    render(
      <FightResults
        fight={aFight({ method: 'draw', winner: null, ai: null })}
        officialTotals="28–28, 28–28, 28–28"
      />,
    );

    expect(screen.getByText('Draw')).toBeInTheDocument();
    expect(screen.queryByText(/28–28/)).not.toBeInTheDocument();
  });

  it("shows our AI judge's card beside it, with how sure it was of the closest round", () => {
    render(<FightResults fight={aFight()} officialTotals={null} />);

    expect(screen.getByText('Our AI judge')).toBeInTheDocument();
    expect(screen.getByText('Alves 29–28')).toBeInTheDocument();
    expect(screen.getByText('Closest round: 80% sure')).toBeInTheDocument();
  });

  it('stresses a round that was close to a coin flip', () => {
    const rounds = [aRoundSure(1, 0.9), aRoundSure(2, 0.55), aRoundSure(3, 0.7)];

    render(<FightResults fight={aFight({ rounds })} officialTotals={null} />);

    expect(screen.getByText('Closest round: only 55% sure')).toBeInTheDocument();
  });

  it('says the card is from the moment a finish ended the fight', () => {
    const fight = aFight({
      method: 'submission',
      endRound: 3,
      ai: { a: 20, b: 18 },
      rounds: [aRound(1, 'a'), aRound(2, 'a'), aRound(3, null)],
    });

    render(<FightResults fight={fight} officialTotals={null} />);

    expect(screen.getByText('Our AI judge when it ended')).toBeInTheDocument();
    expect(screen.getByText('Alves 20–18')).toBeInTheDocument();
    expect(screen.getByText('Closest round: 80% sure')).toBeInTheDocument();
  });

  it('leaves our AI judge out when it did not score the fight', () => {
    render(<FightResults fight={aFight({ ai: null })} officialTotals={null} />);

    expect(screen.queryByText(/Our AI judge/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Closest round/)).not.toBeInTheDocument();
  });
});
