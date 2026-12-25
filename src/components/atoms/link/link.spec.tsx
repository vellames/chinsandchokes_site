import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '@/i18n/client';
import { Link } from './link';

describe('Link', () => {
  it('goes to the plain address in English', () => {
    render(<Link href="/rankings">Rankings</Link>);

    expect(screen.getByRole('link', { name: 'Rankings' })).toHaveAttribute('href', '/rankings');
  });

  it('stays in the language of the page', () => {
    render(
      <LocaleProvider locale="pt">
        <Link href="/rankings" className="link">
          Rankings
        </Link>
      </LocaleProvider>,
    );

    const link = screen.getByRole('link', { name: 'Rankings' });
    expect(link).toHaveAttribute('href', '/pt/rankings');
    expect(link).toHaveClass('link');
  });
});
