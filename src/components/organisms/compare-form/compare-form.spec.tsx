import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MESSAGES } from '@/i18n/messages';
import { MAX_NAME_LENGTH } from '@/modules/fights/application/search-input';
import { testLocale } from '@/testing/locale';
import { CompareForm } from './compare-form';

describe('CompareForm', () => {
  it('asks for two fighters and sends them to the compare page', () => {
    const { container } = render(<CompareForm suggestions={[]} />);

    const first = screen.getByRole('combobox', { name: 'First fighter' });
    const second = screen.getByRole('combobox', { name: 'Second fighter' });
    expect(first).toHaveAttribute('name', 'a');
    expect(second).toHaveAttribute('name', 'b');
    expect(first).toBeRequired();
    expect(second).toBeRequired();
    expect(first).toHaveValue('');
    expect(container.querySelector('form')).toHaveAttribute('action', '/compare');
    expect(screen.getByRole('button', { name: 'Compare' })).toHaveAttribute('type', 'submit');
  });

  it('starts with the names already picked', () => {
    render(<CompareForm a="Ana Alves" b="Bia Braga" suggestions={[]} />);

    expect(screen.getByRole('combobox', { name: 'First fighter' })).toHaveValue('Ana Alves');
    expect(screen.getByRole('combobox', { name: 'Second fighter' })).toHaveValue('Bia Braga');
  });

  it('offers the suggested names to both boxes while typing', () => {
    const { container } = render(<CompareForm suggestions={['Ana Alves', 'Bia Braga']} />);

    const options = [...container.querySelectorAll('datalist#compare-names option')];
    expect(options.map((option) => option.getAttribute('value'))).toEqual([
      'Ana Alves',
      'Bia Braga',
    ]);
    for (const box of screen.getAllByRole('combobox')) {
      expect(box).toHaveAttribute('list', 'compare-names');
    }
  });

  it('stops a name at the length the search accepts', () => {
    render(<CompareForm suggestions={[]} />);

    expect(screen.getByRole('combobox', { name: 'First fighter' })).toHaveAttribute(
      'maxlength',
      String(MAX_NAME_LENGTH),
    );
  });

  it("names the boxes and the button in the reader's language", () => {
    const t = MESSAGES.pt.profileParts.compareForm;
    testLocale.set('pt');

    render(<CompareForm suggestions={[]} />);

    expect(screen.getByRole('combobox', { name: t.first })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: t.second })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: t.submit })).toBeInTheDocument();
  });
});
