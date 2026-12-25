import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  ClosestSkeleton,
  DailySkeleton,
  SimilarSkeleton,
  EraSkeleton,
  FighterSkeleton,
  MatchupSkeleton,
  PathSkeleton,
  TimeMachineSkeleton,
} from './poster-skeleton';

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
    ['ClosestSkeleton', ClosestSkeleton],
    ['TimeMachineSkeleton', TimeMachineSkeleton],
    ['PathSkeleton', PathSkeleton],
    ['DailySkeleton', DailySkeleton],
    ['SimilarSkeleton', SimilarSkeleton],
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

  it('draws the closest fight as two fighters next to the rounds of four judges, over a list', () => {
    render(<ClosestSkeleton />);

    expect(count('photo', band())).toBe(2);
    expect(count('judge', band())).toBe(4);
    expect(count('chip')).toBe(4);
    expect(count('row')).toBeGreaterThan(0);
  });

  it('draws the time machine as the line of years over a ranking', () => {
    render(<TimeMachineSkeleton />);

    expect(count('bar', band())).toBe(1);
    expect(count('row')).toBe(15);
  });

  it('draws a path as two boxes over a row of fighters', () => {
    render(<PathSkeleton />);

    expect(count('field', band())).toBe(2);
    expect(count('photo', band())).toBe(5);
    expect(count('row')).toBe(5);
  });

  it('draws the fighter of the day as one drawing next to the box of the guess', () => {
    render(<DailySkeleton />);

    expect(count('photo', band())).toBe(1);
    expect(count('field', band())).toBe(1);
    expect(count('row')).toBe(3);
  });
});
