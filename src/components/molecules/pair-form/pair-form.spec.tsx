import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PairForm } from './pair-form';

it('sends the two names, under their own parameters, to the page asked for', () => {
  const { container } = render(
    <PairForm
      action="/compare/path"
      fields={[
        { name: 'from', label: 'From', value: 'Ana Alves' },
        { name: 'to', label: 'To', value: '' },
      ]}
      submit="Find the path"
      suggestions={['Bia Braga']}
    />,
  );

  expect(container.querySelector('form')).toHaveAttribute('action', '/compare/path');
  const from = screen.getByRole('combobox', { name: 'From' });
  expect(from).toHaveAttribute('name', 'from');
  expect(from).toHaveValue('Ana Alves');
  expect(screen.getByRole('combobox', { name: 'To' })).toHaveAttribute('name', 'to');
  expect(screen.getByRole('button', { name: 'Find the path' })).toBeInTheDocument();
  expect(container.querySelector('datalist option')).toHaveAttribute('value', 'Bia Braga');
});
