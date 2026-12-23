import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { DivisionPicker } from './division-picker';

const DIVISIONS = [
  { slug: 'flyweight', name: 'Flyweight', href: '/rankings/flyweight', list: <p>Fly list</p> },
  {
    slug: 'lightweight',
    name: 'Lightweight',
    href: '/rankings/lightweight',
    list: <p>Light list</p>,
  },
];

describe('DivisionPicker', () => {
  it('starts on the division asked for and links to its full ranking', () => {
    render(<DivisionPicker divisions={DIVISIONS} initial="lightweight" />);

    const group = screen.getByRole('group', { name: 'Division' });
    expect(group).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Lightweight' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Flyweight' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByText('Light list')).toBeInTheDocument();
    expect(screen.queryByText('Fly list')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Full Lightweight ranking' })).toHaveAttribute(
      'href',
      '/rankings/lightweight',
    );
  });

  it('swaps the list when another division is picked', async () => {
    const user = userEvent.setup();
    render(<DivisionPicker divisions={DIVISIONS} initial="lightweight" />);

    await user.click(screen.getByRole('button', { name: 'Flyweight' }));

    expect(screen.getByRole('button', { name: 'Flyweight' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Lightweight' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByText('Fly list')).toBeInTheDocument();
    expect(screen.queryByText('Light list')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Full Flyweight ranking' })).toHaveAttribute(
      'href',
      '/rankings/flyweight',
    );
  });

  it('can be used from the keyboard', async () => {
    const user = userEvent.setup();
    render(<DivisionPicker divisions={DIVISIONS} initial="flyweight" />);

    await user.tab();
    await user.tab();
    await user.keyboard('{Enter}');

    expect(screen.getByRole('button', { name: 'Lightweight' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByText('Light list')).toBeInTheDocument();
  });

  it('falls back to the first division when the one asked for is not there', () => {
    render(<DivisionPicker divisions={DIVISIONS} initial="heavyweight" />);

    expect(screen.getByRole('button', { name: 'Flyweight' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByText('Fly list')).toBeInTheDocument();
  });

  it('shows no list and no link without divisions', () => {
    render(<DivisionPicker divisions={[]} initial="flyweight" />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
