import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FlagImage } from './flag-image';

describe('FlagImage', () => {
  it('shows the flag of the country with the words it was given', () => {
    render(<FlagImage country="Brazil" alt="Brasil" className="w-4" />);

    const flag = screen.getByRole('img', { name: 'Brasil' });
    expect(flag).toHaveAttribute('src', '/flags/br.svg');
    expect(flag).toHaveClass('w-4');
  });

  it('shows nothing when we do not know the country', () => {
    const { container } = render(<FlagImage country={null} alt="" className="w-4" />);

    expect(container).toBeEmptyDOMElement();
  });

  it('shows nothing for a country without a flag file', () => {
    const { container } = render(<FlagImage country="Atlantis" alt="Atlantis" className="w-4" />);

    expect(container).toBeEmptyDOMElement();
  });
});
