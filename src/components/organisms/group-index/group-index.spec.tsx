import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GroupIndex } from './group-index';

describe('GroupIndex', () => {
  it('links every country or team, with how many fighters it has', () => {
    render(
      <GroupIndex
        title="All countries"
        items={[
          { href: '/countries/brazil', name: 'Brazil', size: 412 },
          { href: '/countries/united-states', name: 'United States', size: 1873 },
        ]}
      />,
    );

    expect(screen.getByRole('heading', { level: 2, name: 'All countries' })).toBeInTheDocument();
    expect(screen.getByText('With the number of fighters on this site.')).toBeInTheDocument();
    const [brazil, unitedStates] = screen.getAllByRole('link');
    expect(brazil).toHaveAttribute('href', '/countries/brazil');
    expect(brazil).toHaveTextContent(/^Brazil\s*412$/);
    expect(unitedStates).toHaveAttribute('href', '/countries/united-states');
    expect(unitedStates).toHaveTextContent(/^United States\s*1,873$/);
  });

  it('keeps the heading when the list is empty', () => {
    render(<GroupIndex title="All teams" items={[]} />);

    expect(screen.getByRole('heading', { name: 'All teams' })).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
