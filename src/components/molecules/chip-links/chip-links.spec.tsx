import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChipLinks } from './chip-links';

const links = [
  { href: '/news', label: 'Latest' },
  { href: '/category/fight-iq', label: 'Fight IQ' },
];

describe('ChipLinks', () => {
  it('lists the links in a named navigation', () => {
    render(<ChipLinks label="News sections" links={links} />);

    expect(screen.getByRole('navigation', { name: 'News sections' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Latest' })).toHaveAttribute('href', '/news');
    expect(screen.getByRole('link', { name: 'Fight IQ' })).toHaveAttribute(
      'href',
      '/category/fight-iq',
    );
  });

  it('marks only the open list as the current page', () => {
    render(<ChipLinks label="News sections" links={links} current="/category/fight-iq" />);

    expect(screen.getByRole('link', { name: 'Fight IQ' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Latest' })).not.toHaveAttribute('aria-current');
  });

  it('marks none when no list is open', () => {
    render(<ChipLinks label="News sections" links={links} />);

    for (const link of screen.getAllByRole('link')) {
      expect(link).not.toHaveAttribute('aria-current');
    }
  });
});
