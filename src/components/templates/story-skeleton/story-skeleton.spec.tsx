import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ArticleSkeleton, FightSkeleton } from './story-skeleton';

const count = (part: string) =>
  screen.getByRole('status').querySelectorAll(`[data-bone="${part}"]`).length;

describe('the skeletons of a story and of a fight', () => {
  it.each([
    ['ArticleSkeleton', ArticleSkeleton],
    ['FightSkeleton', FightSkeleton],
  ])('%s says the page is loading, with a title and no text', (_, Sut) => {
    render(<Sut />);

    const skeleton = screen.getByRole('status', { name: 'Loading' });
    expect(skeleton).toHaveAttribute('aria-busy', 'true');
    expect(skeleton).toHaveTextContent(/^$/);
    expect(count('title')).toBeGreaterThan(0);
  });

  it('draws a story as a narrow column: title, cover, then the lines of the text', () => {
    render(<ArticleSkeleton />);

    expect(count('cover')).toBe(1);
    expect(count('line')).toBeGreaterThan(3);
  });

  it('draws a fight as the headline and the result next to the two fighters', () => {
    render(<FightSkeleton />);

    expect(count('photo')).toBe(2);
    expect(count('fact')).toBe(2);
    expect(count('chip')).toBeGreaterThan(0);
  });
});
