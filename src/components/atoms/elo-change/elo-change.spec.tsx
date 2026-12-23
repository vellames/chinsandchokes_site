import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EloChange } from './elo-change';

describe('EloChange', () => {
  it('shows a gain with a plus sign, strong', () => {
    render(<EloChange change={120} />);

    expect(screen.getByText('+120')).toHaveClass('font-bold');
    expect(screen.getByText('+120')).not.toHaveClass('text-muted');
  });

  it('shows a loss with a minus sign, soft', () => {
    render(<EloChange change={-92} />);

    expect(screen.getByText('−92')).toHaveClass('text-muted');
    expect(screen.getByText('−92')).not.toHaveClass('font-bold');
  });

  it('shows no sign when the number did not move', () => {
    render(<EloChange change={0} className="text-lg" />);

    expect(screen.getByText('0')).toHaveClass('text-muted', 'text-lg');
  });
});
