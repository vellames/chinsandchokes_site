import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Logo } from './logo';

describe('Logo', () => {
  it('links the wordmark to the home page', () => {
    render(<Logo />);

    expect(screen.getByRole('link', { name: 'Chins & Chokes — home' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByAltText('Chins & Chokes')).toHaveClass('h-7');
  });

  it('takes another size', () => {
    render(<Logo className="h-10" />);

    expect(screen.getByAltText('Chins & Chokes')).toHaveClass('h-10');
    expect(screen.getByAltText('Chins & Chokes')).not.toHaveClass('h-7');
  });
});
