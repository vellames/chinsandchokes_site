import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aCard, aFight, aRound } from '@/modules/fights/testing/in-memory-fight-repository';
import { FightStrip } from './fight-strip';

const sure = (number: number, winner: 'a' | 'b', confidence: number) => {
  const round = aRound(number, winner);
  return { ...round, ai: round.ai && { ...round.ai, confidence } };
};

describe('FightStrip', () => {
  it('says who our AI judge gave each round to and how sure it was', () => {
    render(
      <FightStrip
        fight={aFight({
          rounds: [sure(1, 'a', 0.83), sure(2, 'b', 0.57), sure(3, 'b', 0.9)],
          scorecards: [aCard('One', 'abb'), aCard('Two', 'abb'), aCard('Three', 'abb')],
        })}
      />,
    );

    const rounds = screen
      .getAllByRole('listitem')
      .map((item) => item.textContent.replace(/^R\d/, ''));
    expect(rounds).toEqual([
      'Round 1Alves, 83% sure',
      'Round 2Braga, 57% sure',
      'Round 3Braga, 90% sure',
    ]);
  });

  it('draws a longer bar on the side of the winner the surer it was', () => {
    const { container } = render(
      <FightStrip fight={aFight({ rounds: [sure(1, 'a', 0.75), sure(2, 'b', 1)] })} />,
    );

    const bars = [...container.querySelectorAll('[data-side]')].map((bar) => [
      bar.getAttribute('data-side'),
      (bar as HTMLElement).style.width,
    ]);
    expect(bars).toEqual([
      ['a', '50%'],
      ['b', '100%'],
    ]);
  });

  it('points out a round most of the judges gave to the other fighter', () => {
    render(
      <FightStrip
        fight={aFight({
          rounds: [sure(1, 'a', 0.6), sure(2, 'b', 0.8)],
          scorecards: [aCard('One', 'bb'), aCard('Two', 'bb'), aCard('Three', 'ab')],
        })}
      />,
    );

    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent(
      'Round 1Alves, 60% sure. Most judges had Braga',
    );
  });

  it('leaves out a round it did not score, and shows nothing with fewer than two', () => {
    const { container } = render(
      <FightStrip fight={aFight({ rounds: [sure(1, 'a', 0.8), aRound(2, null)] })} />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
