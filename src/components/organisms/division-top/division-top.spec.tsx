import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aPhoto } from '@/modules/fights/testing/fighter-fixtures';
import { aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { DivisionTop } from './division-top';

const table = (fighters: ReturnType<typeof aRanked>[]) => ({
  slug: 'flyweight',
  name: 'Flyweight',
  fighters,
});
const ANA = aRanked('Ana Alves', {
  elo: 2300,
  division: 'Flyweight',
  divisionRank: 1,
  official: [{ division: 'Flyweight', rank: 6, asOf: '2026-12-01' }],
});
const BIA = aRanked('Bia Braga', {
  elo: 2251,
  division: 'Flyweight',
  divisionRank: 2,
  official: [{ division: 'Flyweight', rank: 0, asOf: '2026-12-01' }],
});
const CAU = aRanked('Cau Costa', { elo: 2100, division: 'Flyweight', divisionRank: 3 });

describe('DivisionTop', () => {
  it('names the division and links to the whole ranking', () => {
    render(<DivisionTop table={table([ANA, BIA])} top={5} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Flyweight' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Full Flyweight ranking' })).toHaveAttribute(
      'href',
      '/rankings/flyweight',
    );
  });

  it('lists the top in order, each with the Elo and the place in the UFC ranking', () => {
    render(<DivisionTop table={table([ANA, BIA, CAU])} top={2} />);

    const rows = screen.getAllByRole('listitem');
    expect(rows).toHaveLength(2);
    expect(rows[0]).toHaveTextContent(/^1.*Ana AlvesUFC No\. 62300$/);
    expect(rows[1]).toHaveTextContent(/^2.*Bia BragaUFC champion2251$/);
    expect(within(rows[0] as HTMLElement).getByRole('link')).toHaveAttribute(
      'href',
      '/fighters/ana-alves',
    );
  });

  it("shows each fighter's drawing, or the initials while there is none", () => {
    const drawn = { ...ANA, fighter: { ...ANA.fighter, photo: aPhoto() } };
    const { container } = render(<DivisionTop table={table([drawn, BIA])} top={5} />);

    const rows = screen.getAllByRole('listitem');
    expect(container.querySelectorAll('img')).toHaveLength(1);
    expect(rows[0]?.querySelector('img')).toBeInTheDocument();
    expect(rows[1]).toHaveTextContent('BB');
  });

  it('says how far the No. 1 is from the No. 2, when there are two', () => {
    const { unmount } = render(<DivisionTop table={table([ANA, BIA])} top={5} />);
    expect(screen.getByText(/No\. 1 leads by/)).toHaveTextContent('No. 1 leads by 49');
    unmount();

    render(<DivisionTop table={table([ANA])} top={5} />);
    expect(screen.queryByText(/No\. 1 leads by/)).not.toBeInTheDocument();
  });
});
