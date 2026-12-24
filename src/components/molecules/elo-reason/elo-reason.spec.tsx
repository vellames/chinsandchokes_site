import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EloReasonText } from './elo-reason';

const reason = {
  chance: 0.618,
  weight: 80,
  sentences: ['Yan was the underdog.', 'He won by knockout.'],
  text: 'Yan was the underdog. He won by knockout.',
};

describe('EloReasonText', () => {
  it('joins the sentences in one paragraph', () => {
    render(<EloReasonText reason={reason} name="Yan" />);

    expect(screen.getByText('Yan was the underdog. He won by knockout.')).toBeInTheDocument();
  });

  it('shows the chance by our Elo as a whole percentage, under the name', () => {
    render(<EloReasonText reason={reason} name="Yan" />);

    expect(screen.getByText('Yan’s chance, by our Elo').nextElementSibling).toHaveTextContent(
      /^62%$/,
    );
  });

  it('shows how much the result counted, out of 100', () => {
    render(<EloReasonText reason={reason} name="Yan" />);

    expect(screen.getByText('What the result counts for').nextElementSibling).toHaveTextContent(
      /^80 of 100$/,
    );
  });
});
