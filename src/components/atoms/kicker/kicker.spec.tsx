import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Kicker } from './kicker';

describe('Kicker', () => {
  it('is a plain label without a link', () => {
    render(<Kicker>Fight IQ</Kicker>);

    expect(screen.getByText('Fight IQ')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('links to the section when it has an address', () => {
    render(<Kicker href="/category/fight-iq">Fight IQ</Kicker>);

    expect(screen.getByRole('link', { name: 'Fight IQ' })).toHaveAttribute(
      'href',
      '/category/fight-iq',
    );
  });
});
