import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EraSkeleton, FighterSkeleton, MatchupSkeleton } from './poster-skeleton';

const count = (part: string, root: ParentNode = screen.getByRole('status')) =>
  root.querySelectorAll(`[data-bone="${part}"]`).length;
const band = () => {
  const found = screen.getByRole('status').querySelector('[data-theme="dark"]');
  if (!found) throw new Error('no dark band');
  return found;
};

describe('the skeletons of the pages that open with a dark band', () => {
  it.each([
    ['FighterSkeleton', FighterSkeleton],
    ['MatchupSkeleton', MatchupSkeleton],
    ['EraSkeleton', EraSkeleton],
  ])('%s says the page is loading, with the band on top and no text', (_, Sut) => {
    render(<Sut />);

    const skeleton = screen.getByRole('status', { name: 'Loading' });
    expect(skeleton).toHaveAttribute('aria-busy', 'true');
    expect(skeleton).toHaveTextContent(/^$/);
    expect(skeleton.firstElementChild).toBe(band());
    expect(band()).toHaveClass('band');
    expect(count('title', band())).toBe(1);
  });

  it('draws a fighter as the tape: one drawing between two sets of leaning blocks', () => {
    render(<FighterSkeleton />);

    expect(count('photo', band())).toBe(1);
    expect(band().querySelectorAll('.slab').length).toBeGreaterThan(5);
    expect(count('row')).toBeGreaterThan(0);
  });

  it('draws a matchup as two fighters face to face over one bar', () => {
    render(<MatchupSkeleton />);

    expect(count('photo', band())).toBe(2);
    expect(count('bar', band())).toBe(1);
    expect(count('gap')).toBe(4);
  });

  it('draws a division as its eras over the line of years and the list', () => {
    render(<EraSkeleton />);

    expect(count('photo', band())).toBe(3);
    expect(count('row')).toBeGreaterThan(0);
  });
});
