import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { anEraDivision } from '@/modules/fights/testing/era-fixtures';
import { EraTimeline } from './era-timeline';

describe('EraTimeline', () => {
  it('draws the division on one line, with the title fights under our No. 1', () => {
    render(<EraTimeline division={anEraDivision()} />);

    expect(screen.getByRole('img')).toHaveAccessibleName(/^Lightweight, 2018 to 2021: /);
    expect(document.querySelectorAll('[data-title]')).toHaveLength(4);
    expect(screen.getByText('Our No. 1')).toBeInTheDocument();
    expect(screen.getByText('Last title fight')).toBeInTheDocument();
  });

  it('names each era over its years and says what the squares mean', () => {
    render(<EraTimeline division={anEraDivision()} />);

    const name = screen.getByText('Alves');
    expect(name).toHaveStyle({ gridColumn: '1 / span 3' });
    expect(screen.getByText('2018')).toBeInTheDocument();
    expect(screen.getByText('2021')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'An era: our No. 1 for 3 years or more in a row',
      'Our No. 1 for 1 or 2 years',
      'The same fighter had won the last title fight',
      'Someone else had',
      'No title fight yet',
    ]);
  });

  it('is nothing for a division with no years', () => {
    const { container } = render(<EraTimeline division={anEraDivision({ years: [] })} />);

    expect(container).toBeEmptyDOMElement();
  });
});
