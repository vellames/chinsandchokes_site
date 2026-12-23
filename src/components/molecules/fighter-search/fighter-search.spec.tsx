import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { FighterSearch } from './fighter-search';

describe('FighterSearch', () => {
  it('is a search form that sends the name to the fighters page', () => {
    render(<FighterSearch id="find" className="mt-4" />);

    const form = screen.getByRole('search');
    expect(form).toHaveAttribute('action', '/fighters');
    expect(form).toHaveClass('mt-4');
    expect(within(form).getByRole('button', { name: 'Search' })).toHaveAttribute('type', 'submit');
  });

  it('has a labelled, required field that is sent as "name"', () => {
    render(<FighterSearch id="find" />);

    const field = screen.getByRole('searchbox', { name: 'Find a fighter' });
    expect(field).toBeRequired();
    expect(field).toHaveAttribute('name', 'name');
    expect(field).toHaveAttribute('id', 'find');
  });

  it('stops a name at 60 characters', async () => {
    render(<FighterSearch id="find" />);
    const field = screen.getByRole('searchbox', { name: 'Find a fighter' });

    await userEvent.type(field, 'a'.repeat(65));

    expect(field).toHaveValue('a'.repeat(60));
  });

  it('offers no suggestions by default', () => {
    const { container } = render(<FighterSearch id="find" />);

    expect(screen.getByRole('searchbox')).not.toHaveAttribute('list');
    expect(container.querySelector('datalist')).not.toBeInTheDocument();
  });

  it('suggests the names it is given', () => {
    const { container } = render(
      <FighterSearch id="find" suggestions={['Petr Yan', 'Song Yadong']} />,
    );

    const list = container.querySelector('datalist');
    expect(screen.getByRole('combobox', { name: 'Find a fighter' })).toHaveAttribute(
      'list',
      'find-names',
    );
    expect(list).toHaveAttribute('id', 'find-names');
    expect([...(list?.querySelectorAll('option') ?? [])].map((o) => o.value)).toEqual([
      'Petr Yan',
      'Song Yadong',
    ]);
  });
});
