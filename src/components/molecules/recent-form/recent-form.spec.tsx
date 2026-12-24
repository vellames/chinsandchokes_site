import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { career } from '@/modules/fights';
import { aBout, anAnalysed } from '@/modules/fights/testing/fighter-fixtures';
import { aFight } from '@/modules/fights/testing/in-memory-fight-repository';
import { RecentForm } from './recent-form';

const entries = (wins: number) =>
  career.timeline({
    fights: [
      anAnalysed({ fight: aFight({ winner: 'a' }) }),
      ...Array.from({ length: wins }, () => anAnalysed()),
    ],
    bouts: [aBout()],
  });

describe('RecentForm', () => {
  it('shows the latest five results, newest first, each with the opponent', () => {
    render(<RecentForm entries={entries(5)} />);

    const form = within(screen.getByRole('list', { name: 'Last 5 fights, newest first' }));
    expect(form.getAllByRole('listitem').map((item) => item.getAttribute('title'))).toEqual([
      'Loss to Ana Alves',
      'Win over Ana Alves',
      'Win over Ana Alves',
      'Win over Ana Alves',
      'Win over Ana Alves',
    ]);
    expect(form.getAllByText('Win over Ana Alves')).toHaveLength(4);
  });

  it('counts what there is in a short career, fights elsewhere included', () => {
    render(<RecentForm entries={entries(0)} />);

    const form = within(screen.getByRole('list', { name: 'Last 2 fights, newest first' }));
    expect(form.getAllByRole('listitem')[1]).toHaveAttribute('title', 'Win over Caio Costa');
  });

  it('shows nothing with a single fight or none', () => {
    const { container } = render(<RecentForm entries={entries(0).slice(0, 1)} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('says "Last 5" next to the list, unless the page already says it', () => {
    const { rerender } = render(<RecentForm entries={entries(5)} />);
    expect(screen.getByText('Last 5')).toBeInTheDocument();

    rerender(<RecentForm entries={entries(5)} bare />);

    expect(screen.queryByText('Last 5')).not.toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Last 5 fights, newest first' })).toBeInTheDocument();
  });
});
