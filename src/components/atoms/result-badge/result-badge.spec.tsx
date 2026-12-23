import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ResultBadge } from './result-badge';

describe('ResultBadge', () => {
  it.each([
    ['win', 'W', 'Win'],
    ['loss', 'L', 'Loss'],
    ['draw', 'D', 'Draw'],
    ['no_contest', 'NC', 'No contest'],
  ] as const)('shows %s as %s and reads it out as "%s"', (result, letter, label) => {
    render(<ResultBadge result={result} />);

    expect(screen.getByText(letter)).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText(label)).toHaveClass('sr-only');
    expect(screen.getByTitle(label)).toBeInTheDocument();
  });

  it('keeps lime for the win only', () => {
    render(
      <>
        <ResultBadge result="win" />
        <ResultBadge result="loss" />
      </>,
    );

    expect(screen.getByTitle('Win')).toHaveClass('bg-lime');
    expect(screen.getByTitle('Loss')).not.toHaveClass('bg-lime');
  });
});
