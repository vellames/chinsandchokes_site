import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { describe, expect, it } from 'vitest';
import { CareerFilter } from './career-filter';

const PROPS: ComponentProps<typeof CareerFilter> = {
  views: [
    { key: 'all', label: 'All', count: 3 },
    { key: 'losses', label: 'Losses', count: 2 },
  ],
  head: <p>the columns</p>,
  rows: [
    { key: '1', cuts: ['all'], content: 'a win' },
    { key: '2', cuts: ['all', 'losses'], content: 'a loss' },
    { key: '3', cuts: ['all', 'losses'], content: 'an old loss' },
  ],
  recent: 3,
  older: 'Show older fights',
};

const show = (props: Partial<typeof PROPS> = {}) => render(<CareerFilter {...PROPS} {...props} />);
const visible = () => screen.getAllByRole('listitem').map((row) => row.textContent);

describe('CareerFilter', () => {
  it('opens on the whole career and says how many fights each cut has', () => {
    show();

    expect(screen.getByText('the columns')).toBeInTheDocument();
    expect(visible()).toEqual(['a win', 'a loss', 'an old loss']);
    expect(screen.getByRole('button', { name: 'All, 3 fights' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Losses, 2 fights' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('shows only the rows of the cut the reader picks, and all of them again', async () => {
    show();

    await userEvent.click(screen.getByRole('button', { name: 'Losses, 2 fights' }));
    expect(visible()).toEqual(['a loss', 'an old loss']);

    await userEvent.click(screen.getByRole('button', { name: 'All, 3 fights' }));
    expect(visible()).toEqual(['a win', 'a loss', 'an old loss']);
  });

  it('folds the older rows, still in the page for search engines, until the reader asks', async () => {
    show({ recent: 1 });

    expect(visible()).toEqual(['a win']);
    expect(screen.getByText('an old loss')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Show older fights' }));

    expect(visible()).toEqual(['a win', 'a loss', 'an old loss']);
    expect(screen.queryByRole('button', { name: 'Show older fights' })).not.toBeInTheDocument();
  });

  it('never folds a cut', async () => {
    show({ recent: 1 });

    await userEvent.click(screen.getByRole('button', { name: 'Losses, 2 fights' }));

    expect(visible()).toEqual(['a loss', 'an old loss']);
    expect(screen.queryByRole('button', { name: 'Show older fights' })).not.toBeInTheDocument();
  });

  it('has no buttons when there is only the whole career', () => {
    show({ views: PROPS.views.slice(0, 1) });

    expect(visible()).toHaveLength(3);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
