import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Flag } from './flag';

describe('Flag', () => {
  it('shows the flag of the country, named after it', () => {
    render(<Flag country="Brazil" className="w-4" />);

    const flag = screen.getByRole('img', { name: 'Brazil' });
    expect(flag).toHaveAttribute('src', '/flags/br.svg');
    expect(flag).toHaveClass('w-4');
  });

  it('shows nothing when we do not know the country', () => {
    const { container } = render(<Flag country={null} className="w-4" />);

    expect(container).toBeEmptyDOMElement();
  });

  it('shows nothing for a country without a flag file', () => {
    const { container } = render(<Flag country="Atlantis" className="w-4" />);

    expect(container).toBeEmptyDOMElement();
  });
});
