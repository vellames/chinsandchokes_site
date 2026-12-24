import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { anEraDivision } from '@/modules/fights/testing/era-fixtures';
import { ReignList } from './reign-list';

describe('ReignList', () => {
  it('has one line per spell as our No. 1, newest first, with the era marked', () => {
    render(<ReignList division={anEraDivision()} />);

    const items = within(
      screen.getByRole('list', { name: 'Lightweight: every No. 1' }),
    ).getAllByRole('listitem');
    expect(items).toHaveLength(2);
    const [braga, alves] = items.map((item) =>
      within(item.querySelector('summary') as HTMLElement),
    );
    expect(braga?.getByText('2021')).toBeInTheDocument();
    expect(braga?.getByText('1 year')).toBeInTheDocument();
    expect(braga?.getByText('Ana Alves had won it.')).toBeInTheDocument();
    expect(braga?.queryByText('Era')).not.toBeInTheDocument();
    expect(alves?.getByText('2018–20')).toBeInTheDocument();
    expect(alves?.getByText('3 years')).toBeInTheDocument();
    expect(alves?.getByText('Era')).toBeInTheDocument();
    expect(alves?.getByText('2500')).toBeInTheDocument();
    expect(alves?.getByText('150 points')).toBeInTheDocument();
    expect(
      alves?.getByText('The same fighter had won it from 2019. No title fight before that.'),
    ).toBeInTheDocument();
    expect(alves?.getByRole('link', { name: 'Ana Alves' })).toHaveAttribute(
      'href',
      '/fighters/ana-alves',
    );
  });

  it('keeps each year of a spell one click away', () => {
    render(<ReignList division={anEraDivision()} />);

    const rows = within(
      screen.getByRole('table', { name: 'Ana Alves, 2018 to 2020, year by year', hidden: true }),
    )
      .getAllByRole('row', { hidden: true })
      .slice(1);
    expect(rows.map((row) => row.textContent)).toEqual([
      'End of 20202500150 pointsSame fighter',
      'End of 20192400100 pointsSame fighter',
      'End of 20182300No title fight yet',
    ]);
    expect(
      within(screen.getByRole('table', { name: 'Bia Braga, 2021, year by year', hidden: true }))
        .getAllByRole('row', { hidden: true })
        .at(-1),
    ).toHaveTextContent('End of 20212380Ana Alves');
    expect(screen.getByText('Show each year of Ana Alves, 2018 to 2020')).toBeInTheDocument();
  });
});
