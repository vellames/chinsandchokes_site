import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  EventSkeleton,
  GroupSkeleton,
  JudgeSkeleton,
  LeagueSkeleton,
  RankingSkeleton,
  YearSkeleton,
} from './record-skeleton';

const count = (part: string) =>
  screen.getByRole('status').querySelectorAll(`[data-bone="${part}"]`).length;

describe('the skeletons of the record book pages', () => {
  it.each([
    ['RankingSkeleton', RankingSkeleton],
    ['EventSkeleton', EventSkeleton],
    ['YearSkeleton', YearSkeleton],
    ['JudgeSkeleton', JudgeSkeleton],
    ['GroupSkeleton', GroupSkeleton],
    ['LeagueSkeleton', LeagueSkeleton],
  ])('%s says the page is loading, with a title, no text and no dark band', (_, Sut) => {
    render(<Sut />);

    const skeleton = screen.getByRole('status', { name: 'Loading' });
    expect(skeleton).toHaveAttribute('aria-busy', 'true');
    expect(skeleton).toHaveTextContent(/^$/);
    expect(count('title')).toBeGreaterThan(0);
    expect(count('crumb')).toBe(1);
    expect(skeleton.querySelector('[data-theme="dark"]')).toBeNull();
  });

  it('draws a ranking as the list picker over one table with a header', () => {
    render(<RankingSkeleton />);

    expect(count('chip')).toBeGreaterThan(0);
    expect(count('head')).toBe(1);
    expect(count('row')).toBe(15);
  });

  it('draws an event as fight cards, not as a table', () => {
    render(<EventSkeleton />);

    expect(count('fight')).toBe(8);
    expect(count('row')).toBe(0);
  });

  it('draws a year as a table of events with no drawings and the other years under it', () => {
    render(<YearSkeleton />);

    expect(count('row')).toBeGreaterThan(0);
    expect(count('thumb')).toBe(0);
    expect(count('chip')).toBeGreaterThan(0);
  });

  it('draws a judge as three numbers over the split cards', () => {
    render(<JudgeSkeleton />);

    expect(count('fact')).toBe(3);
    expect(count('row')).toBeGreaterThan(0);
  });

  it('draws a country or a team as its numbers over two lists side by side', () => {
    render(<GroupSkeleton />);

    expect(count('fact')).toBeGreaterThan(0);
    expect(screen.getByRole('status').querySelectorAll('.card')).toHaveLength(2);
  });
});
