import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aLeagueFighter } from '@/modules/leagues/testing/league-fixtures';
import { LeagueTable } from './league-table';

const PAGE = { slug: 'corey-anderson', shortName: 'Anderson', photo: null };

describe('LeagueTable', () => {
  it('shows the place, the record there, the last fight, and the Elo with its margin', () => {
    render(<LeagueTable fighters={[aLeagueFighter('Phil De Fries')]} />);

    const row = screen.getByRole('listitem');
    expect(row).toHaveTextContent('Phil De Fries');
    expect(row).toHaveTextContent('15-0 here, last fight Nov 14, 2026');
    expect(row).toHaveTextContent('2099±307');
  });

  it('links only who has a page here', () => {
    render(
      <LeagueTable
        fighters={[
          aLeagueFighter('Corey Anderson', { page: PAGE }),
          aLeagueFighter('Phil De Fries', { rank: 2 }),
        ]}
      />,
    );

    const [first, second] = screen.getAllByRole('listitem') as [HTMLElement, HTMLElement];
    expect(within(first).getByRole('link')).toHaveAttribute('href', '/fighters/corey-anderson');
    expect(within(second).queryByRole('link')).not.toBeInTheDocument();
  });
});
