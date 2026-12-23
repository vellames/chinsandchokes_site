import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FightTeams } from './fight-teams';

describe('FightTeams', () => {
  it('says we do not know, instead of guessing from today', () => {
    render(<FightTeams teams={[]} />);

    expect(screen.getByText("We don't know the team at the time")).toBeInTheDocument();
    expect(screen.queryByText(/Trained at/)).not.toBeInTheDocument();
  });

  it('links a team that has a page', () => {
    render(<FightTeams teams={[{ name: 'Kings MMA', slug: 'kings-mma', move: null }]} />);

    expect(screen.getByRole('link', { name: 'Kings MMA' })).toHaveAttribute(
      'href',
      '/teams/kings-mma',
    );
  });

  it('names a team without a page, with no link', () => {
    const { container } = render(
      <FightTeams teams={[{ name: 'Nova União', slug: null, move: null }]} />,
    );

    expect(container).toHaveTextContent(/^Trained at Nova União$/);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('lists several teams and says when the fighter joined or left that year', () => {
    const { container } = render(
      <FightTeams
        teams={[
          { name: 'Kings MMA', slug: 'kings-mma', move: 'joined' },
          { name: 'Nova União', slug: null, move: 'left' },
          { name: 'Chute Boxe', slug: null, move: null },
        ]}
      />,
    );

    expect(container).toHaveTextContent(
      /^Trained at Kings MMA \(joined that year\), Nova União \(left that year\), Chute Boxe$/,
    );
  });
});
