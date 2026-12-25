import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '@/i18n/client';
import { Form } from './form';

describe('Form', () => {
  it('searches in the language of the page', () => {
    render(
      <LocaleProvider locale="es">
        <Form action="/fighters" aria-label="Search" />
      </LocaleProvider>,
    );

    expect(screen.getByRole('form', { name: 'Search' })).toHaveAttribute('action', '/es/fighters');
  });

  it('goes to the plain address in English', () => {
    render(<Form action="/fighters" aria-label="Search" />);

    expect(screen.getByRole('form', { name: 'Search' })).toHaveAttribute('action', '/fighters');
  });
});
