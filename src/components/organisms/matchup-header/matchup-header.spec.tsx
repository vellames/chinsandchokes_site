import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { type FighterProfile, matchups } from '@/modules/fights';
import { anAnalysed, aRating } from '@/modules/fights/testing/fighter-fixtures';
import { aProfile } from '@/modules/fights/testing/in-memory-fight-repository';
import { MatchupHeader } from './matchup-header';

const rated = (after: number) => [
  anAnalysed({ elo: { before: after - 20, after } }),
  anAnalysed({ elo: { before: after - 40, after: after - 20 } }),
  anAnalysed({ elo: { before: after - 60, after: after - 40 } }),
];
const ana = (over: Partial<FighterProfile> = {}) =>
  aProfile('Ana Alves', {
    rating: aRating({ elo: 1700, division: 'Lightweight', divisionRank: 3 }),
    record: { wins: 10, losses: 2, draws: 0, noContests: 0, date: '2026-12-01' },
    fights: rated(1700),
    ...over,
  });
const bia = (over: Partial<FighterProfile> = {}) =>
  aProfile('Bia Braga', {
    rating: aRating({ elo: 1500, division: 'Lightweight', divisionRank: 1 }),
    fights: rated(1500),
    ...over,
  });

const show = (a = ana(), b = bia()) =>
  render(<MatchupHeader a={a} b={b} matchup={matchups.matchup(a, b, 'en')} />);

describe('MatchupHeader', () => {
  it('puts the two face to face, each name on the way to the fighter', () => {
    show();

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ana Alves vs. Bia Braga');
    expect(screen.getByRole('link', { name: 'Ana Alves' })).toHaveAttribute(
      'href',
      '/fighters/ana-alves',
    );
    expect(screen.getByRole('link', { name: 'Bia Braga' })).toHaveAttribute(
      'href',
      '/fighters/bia-braga',
    );
    expect(screen.getByText('Lightweight · No. 3 vs. No. 1 in our ranking')).toBeInTheDocument();
    expect(screen.getByText('No. 3 at Lightweight · 10–2')).toBeInTheDocument();
    expect(screen.getByText('No. 1 at Lightweight')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Compare two others' })).toHaveAttribute(
      'href',
      '/compare',
    );
  });

  it('says who our Elo favors, with the chance and the Elo of each and what the chance means', () => {
    show();

    expect(
      screen.getByRole('heading', { name: 'Alves is the clear favorite' }),
    ).toBeInTheDocument();
    expect(screen.getByText('65%').closest('p')).toHaveTextContent(
      '65% chance for Alves, Elo 1700',
    );
    expect(screen.getByText('35%').closest('p')).toHaveTextContent(
      '35% chance for Braga, Elo 1500',
    );
    expect(screen.getByText('65%').closest('p')).toHaveClass('bg-lime');
    expect(screen.getByText('35%').closest('p')).not.toHaveClass('bg-lime');
    expect(
      screen.getByText(/Alves is 200 Elo points ahead\. Out of 100 fights/),
    ).toBeInTheDocument();
  });

  it('fills the side of the second fighter when our Elo favors her', () => {
    show(
      ana({ rating: aRating({ elo: 1500 }), fights: rated(1500) }),
      bia({ rating: aRating({ elo: 1700 }), fights: rated(1700) }),
    );

    expect(screen.getByText('65%').closest('p')).toHaveTextContent('chance for Braga');
    expect(screen.getByText('65%').closest('p')).toHaveClass('bg-lime');
    expect(screen.getByText('35%').closest('p')).not.toHaveClass('bg-lime');
  });

  it('fills neither side on an even chance', () => {
    show(ana(), bia({ rating: aRating({ elo: 1700 }), fights: rated(1700) }));

    expect(
      screen.getAllByText('50%').map((n) => n.closest('p')?.className.includes('bg-lime')),
    ).toEqual([false, false]);
    expect(screen.getByText(/They have the same Elo/)).toBeInTheDocument();
  });

  it('warns before the chance is trusted', () => {
    show(ana({ fights: rated(1700).slice(0, 1) }));

    expect(screen.getByText(/Ana Alves is new to our ranking/)).toBeInTheDocument();
  });

  it('shows no chance when there is none, only why', () => {
    show(ana(), bia({ rating: null, fights: [] }));

    expect(screen.queryByText('Who our Elo favors')).not.toBeInTheDocument();
    expect(screen.queryByText(/chance for/)).not.toBeInTheDocument();
    expect(screen.getByText(/Our Elo needs a rated fight from both/)).toBeInTheDocument();
    expect(screen.getByText('Not ranked')).toBeInTheDocument();
  });

  it('names both divisions when they differ, and only the division when one is not ranked', () => {
    const { unmount } = show(
      ana(),
      bia({ rating: aRating({ elo: 1500, division: 'Welterweight', divisionRank: 1 }) }),
    );
    expect(screen.getByText('Lightweight vs. Welterweight')).toBeInTheDocument();
    unmount();

    show(
      ana(),
      bia({ rating: aRating({ elo: 1500, division: 'Lightweight', divisionRank: null }) }),
    );
    expect(screen.getByText('Lightweight')).toBeInTheDocument();
    expect(screen.getByText('Not ranked at Lightweight')).toBeInTheDocument();
  });

  it('closes with what the page hands it', () => {
    const [a, b] = [ana(), bia()];
    render(
      <MatchupHeader a={a} b={b} matchup={matchups.matchup(a, b, 'en')}>
        <a href="#tape">Tale of the tape</a>
      </MatchupHeader>,
    );

    expect(screen.getByRole('link', { name: 'Tale of the tape' })).toBeInTheDocument();
  });
});
