import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Folded, FoldedTable, type StandingRow, StandingsTable } from './standings-table';

const COUNTRIES = ['Brazil', 'Canada', 'Chile', 'China', 'Croatia', 'Argentina', 'Australia'];

const rows = (count: number): StandingRow[] =>
  COUNTRIES.slice(0, count).map((name, i) => ({
    href: `/countries/${name.toLowerCase()}`,
    name,
    place: i + 1,
    note: `${10 - i} fighters`,
    value: 300 - 10 * i,
  }));

const names = (list: HTMLElement) =>
  within(list)
    .getAllByRole('link')
    .map((a) => a.getAttribute('href'));

describe('StandingsTable', () => {
  it('lists each row in order with its place, note and number, linked to its page', () => {
    render(<StandingsTable rows={rows(2)} unit="points" />);

    const [first, second] = screen.getAllByRole('link');
    expect(first).toHaveAttribute('href', '/countries/brazil');
    expect(first).toHaveTextContent('1Brazil10 fighters300points');
    expect(second).toHaveAttribute('href', '/countries/canada');
    expect(second).toHaveTextContent('2Canada9 fighters290points');
  });

  it('shows no flag unless the names are countries', () => {
    render(<StandingsTable rows={rows(1)} unit="points" />);

    expect(screen.queryByRole('img', { hidden: true })).not.toBeInTheDocument();
  });

  it('shows the flag of each country, for the eye only', () => {
    render(<StandingsTable rows={rows(2)} unit="points" flags />);

    expect(screen.getAllByRole('img', { hidden: true })).toHaveLength(2);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});

describe('FoldedTable', () => {
  it('shows the first rows and keeps the rest one tap away', () => {
    render(<FoldedTable rows={rows(7)} first={3} unit="points" />);

    const [shown, rest] = screen.getAllByRole('list');
    expect(names(shown!)).toEqual(['/countries/brazil', '/countries/canada', '/countries/chile']);
    expect(screen.getByText('Show the other 4')).toBeInTheDocument();
    expect(rest!.closest('details')).not.toHaveAttribute('open');
    expect(names(rest!)).toHaveLength(4);
  });

  it('shows every row when only a few would be left out', () => {
    render(<FoldedTable rows={rows(6)} first={3} unit="points" />);

    expect(names(screen.getByRole('list'))).toHaveLength(6);
    expect(screen.queryByText(/Show the other/)).not.toBeInTheDocument();
  });

  it('passes the unit and the flags on to both parts', () => {
    render(<FoldedTable rows={rows(7)} first={3} unit="fighters ranked" flags />);

    expect(screen.getAllByText('fighters ranked')).toHaveLength(7);
    expect(screen.getAllByRole('img', { hidden: true })).toHaveLength(7);
  });
});

describe('Folded', () => {
  it('puts the rest behind its label', () => {
    render(
      <Folded label="Show 2 more" more={<p>The rest</p>}>
        <p>The start</p>
      </Folded>,
    );

    expect(screen.getByText('The start')).toBeInTheDocument();
    expect(screen.getByText('Show 2 more').closest('details')).toContainElement(
      screen.getByText('The rest'),
    );
  });

  it('shows only the start when there is no rest', () => {
    render(
      <Folded label="Show 0 more" more={false}>
        <p>The start</p>
      </Folded>,
    );

    expect(screen.getByText('The start')).toBeInTheDocument();
    expect(screen.queryByText('Show 0 more')).not.toBeInTheDocument();
  });
});
