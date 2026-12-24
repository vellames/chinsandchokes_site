import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { anEraDivision } from '@/modules/fights/testing/era-fixtures';
import { EraStrip } from './era-strip';

const kinds = (attribute: string) =>
  [...document.querySelectorAll(`[${attribute}]`)].map((cell) => cell.getAttribute(attribute));

describe('EraStrip', () => {
  it('draws a square per year, with the eras apart from the other years', () => {
    render(<EraStrip division={anEraDivision()} from={2016} to={2021} />);

    expect(
      screen.getByRole('img', {
        name: 'Lightweight, 2016 to 2021: our No. 1 of each year, with the eras marked',
      }),
    ).toBeInTheDocument();
    expect(kinds('data-year')).toEqual(['empty', 'empty', 'era', 'era', 'era', 'other']);
    expect(kinds('data-title')).toEqual([]);
  });

  it('adds a row that says whether the same fighter had won the last title fight', () => {
    render(<EraStrip division={anEraDivision()} from={2018} to={2021} titles />);

    expect(kinds('data-title')).toEqual(['none', 'same', 'same', 'other']);
    expect(screen.getByRole('img')).toHaveAccessibleName(
      'Lightweight, 2018 to 2021: our No. 1 of each year, with the eras marked, and whether the same fighter had won the last title fight',
    );
  });
});
