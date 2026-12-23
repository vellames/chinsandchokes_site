import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EloExplainer } from './elo-explainer';

describe('EloExplainer', () => {
  it('explains the rating in five points', () => {
    render(<EloExplainer asOf="May 9, 2026" />);

    expect(screen.getByText(/Elo is a rating system from chess/)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
  });

  it('says it is our ranking and through which day the fights count', () => {
    render(<EloExplainer asOf="May 9, 2026" />);

    expect(screen.getByText(/This is our own ranking, not the UFC/)).toHaveTextContent(
      'Fights through May 9, 2026.',
    );
  });

  it('never uses the chess scale for the chance of winning', () => {
    render(<EloExplainer asOf="May 9, 2026" />);

    expect(screen.getByText(/A gap of 200 points/)).toHaveTextContent('about 6 times in 10');
  });
});
