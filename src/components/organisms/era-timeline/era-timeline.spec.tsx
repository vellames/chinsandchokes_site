import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { anEraDivision } from '@/modules/fights/testing/era-fixtures';
import { EraTimeline } from './era-timeline';

describe('EraTimeline', () => {
  it('has a row per year with our No. 1, the lead and the last title-fight winner', () => {
    render(<EraTimeline division={anEraDivision()} />);

    const rows = within(screen.getByRole('table', { name: 'Lightweight, year by year' }))
      .getAllByRole('row')
      .slice(1);
    expect(rows.map((row) => row.textContent)).toEqual([
      '2021BBBia Braga2380Ana AlvesNo',
      '2020AAAna Alves2500150 pointsAna AlvesYes',
      '2019AAAna Alves2400100 pointsAna AlvesYes',
      '2018AAAna Alves2300No title fight yet',
    ]);
    expect(within(rows[0] as HTMLElement).getByRole('link', { name: 'Bia Braga' })).toHaveAttribute(
      'href',
      '/fighters/bia-braga',
    );
  });

  it('draws one block per reign and marks an era of three years or more', () => {
    render(<EraTimeline division={anEraDivision()} />);

    const strip = screen.getByTestId('era-strip');
    expect(within(strip).getByTitle('Ana Alves, 2018 to 2020')).toHaveAttribute('data-era', 'true');
    expect(within(strip).getByTitle('Bia Braga, 2021')).toHaveAttribute('data-era', 'false');
    expect(within(strip).getByTitle('Ana Alves, 2019 to 2021')).toBeInTheDocument();
    expect(strip).toHaveAttribute('aria-hidden', 'true');
  });

  it('uses the initials when a reign lasted a single year', () => {
    render(
      <EraTimeline
        division={anEraDivision({
          reigns: [{ fighter: aFighter('Bia Braga'), from: 2021, to: 2021, years: 1 }],
        })}
      />,
    );

    expect(screen.getByTitle('Bia Braga, 2021')).toHaveTextContent('BB');
  });
});
