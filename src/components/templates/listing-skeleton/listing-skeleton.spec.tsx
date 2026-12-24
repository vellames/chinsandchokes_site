import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ListingSkeleton } from './listing-skeleton';

const count = (part: string) =>
  screen.getByRole('status').querySelectorAll(`[data-bone="${part}"]`).length;

describe('ListingSkeleton', () => {
  it('tells assistive technology the list is loading', () => {
    render(<ListingSkeleton />);

    expect(screen.getByRole('status', { name: 'Loading' })).toHaveAttribute('aria-busy', 'true');
  });

  it('holds the place of a title and six stories, with no text', () => {
    render(<ListingSkeleton />);

    expect(count('title')).toBe(1);
    expect(count('story')).toBe(6);
    expect(count('chip')).toBe(0);
    expect(screen.getByRole('status')).toHaveTextContent(/^$/);
  });

  it('holds the place of the section links on the pages that have them', () => {
    render(<ListingSkeleton sections />);

    expect(count('chip')).toBeGreaterThan(0);
  });
});
