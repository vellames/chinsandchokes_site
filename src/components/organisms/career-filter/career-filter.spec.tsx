import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { CareerFilter } from './career-filter';

const VIEWS = [
  { key: 'all', label: 'All', count: 12, list: <p>every fight</p> },
  { key: 'losses', label: 'Losses', count: 2, list: <p>the losses</p> },
];

describe('CareerFilter', () => {
  it('opens on the whole career and says how many fights each cut has', () => {
    render(<CareerFilter views={VIEWS} />);

    expect(screen.getByText('every fight')).toBeInTheDocument();
    expect(screen.queryByText('the losses')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'All, 12 fights' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Losses, 2 fights' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('shows the cut the reader picks', async () => {
    render(<CareerFilter views={VIEWS} />);

    await userEvent.click(screen.getByRole('button', { name: 'Losses, 2 fights' }));

    expect(screen.getByText('the losses')).toBeInTheDocument();
    expect(screen.queryByText('every fight')).not.toBeInTheDocument();
  });

  it('has no buttons when there is only the whole career', () => {
    render(<CareerFilter views={VIEWS.slice(0, 1)} />);

    expect(screen.getByText('every fight')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
