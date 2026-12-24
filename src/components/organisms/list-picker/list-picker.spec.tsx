import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ListPicker } from './list-picker';

const LISTS = [
  {
    slug: 'flyweight',
    name: 'Flyweight',
    href: '/rankings/flyweight',
    more: 'Full Flyweight ranking',
    list: <p>Fly list</p>,
  },
  {
    slug: 'lightweight',
    name: 'Lightweight',
    href: '/rankings/lightweight',
    more: 'Full Lightweight ranking',
    list: <p>Light list</p>,
  },
];

describe('ListPicker', () => {
  it('starts on the list asked for, under the label given, and links to the whole of it', () => {
    render(<ListPicker label="Division" lists={LISTS} initial="lightweight" />);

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
    render(<ListPicker label="Division" lists={LISTS} initial="lightweight" />);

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
    render(<ListPicker label="Division" lists={LISTS} initial="flyweight" />);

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
    render(<ListPicker label="Division" lists={LISTS} initial="heavyweight" />);

    expect(screen.getByRole('button', { name: 'Flyweight' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByText('Fly list')).toBeInTheDocument();
  });

  it('shows no list and no link without divisions', () => {
    render(<ListPicker label="Division" lists={[]} initial="flyweight" />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
