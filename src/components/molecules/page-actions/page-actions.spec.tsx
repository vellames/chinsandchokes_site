import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PageActions } from './page-actions';

const main = { href: '/compare/petr-yan-vs-song-yadong', label: 'Compare with Song' };

describe('PageActions', () => {
  it('puts the main action first, then a link to each part of the page', () => {
    render(
      <PageActions
        main={main}
        parts={[
          { id: 'fights', label: 'Fights' },
          { id: 'elo', label: 'Elo' },
        ]}
      />,
    );

    const links = screen.getAllByRole('link');
    expect(screen.getByRole('navigation', { name: 'On this page' })).toBeInTheDocument();
    expect(links.map((link) => link.textContent)).toEqual(['Compare with Song', 'Fights', 'Elo']);
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/compare/petr-yan-vs-song-yadong',
      '#fights',
      '#elo',
    ]);
  });

  it('keeps the button look for the main action only', () => {
    render(<PageActions main={main} parts={[{ id: 'fights', label: 'Fights' }]} />);

    expect(screen.getByRole('link', { name: 'Compare with Song' })).toHaveClass('btn');
    expect(screen.getByRole('link', { name: 'Fights' })).not.toHaveClass('btn');
  });

  it('shows the main action alone on a page without parts', () => {
    render(<PageActions main={main} parts={[]} />);

    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('goes to the middle of a band when asked, the links to each part first for the eye', () => {
    render(<PageActions main={main} parts={[{ id: 'fights', label: 'Fights' }]} centered />);

    expect(screen.getByRole('navigation', { name: 'On this page' })).toHaveClass('justify-center');
    expect(screen.getByRole('link', { name: 'Compare with Song' })).toHaveClass('order-last');
  });
});
