import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  FightBrowserSkeleton,
  FighterResultsSkeleton,
  MatchupPickerSkeleton,
} from './search-skeleton';

const count = (part: string) =>
  screen.getByRole('status').querySelectorAll(`[data-bone="${part}"]`).length;

describe('the skeletons of the parts of a page that wait for a search', () => {
  it('draws the fights as the search box, the filters and the fight cards', () => {
    render(<FightBrowserSkeleton />);

    const skeleton = screen.getByRole('status', { name: 'Loading fights' });
    expect(skeleton).toHaveAttribute('aria-busy', 'true');
    expect(skeleton).toHaveTextContent(/^$/);
    expect(count('field')).toBe(1);
    expect(count('chip')).toBe(4);
    expect(count('fight')).toBeGreaterThan(0);
  });

  it('draws the fighters as the search box, a chip per letter and the list in two columns', () => {
    render(<FighterResultsSkeleton />);

    const skeleton = screen.getByRole('status', { name: 'Loading fighters' });
    expect(skeleton).toHaveTextContent(/^$/);
    expect(count('field')).toBe(1);
    expect(count('chip')).toBe(26);
    expect(count('row')).toBeGreaterThan(0);
  });

  it('draws the matchup picker as two boxes over the list of matchups', () => {
    render(<MatchupPickerSkeleton />);

    const skeleton = screen.getByRole('status', { name: 'Loading' });
    expect(skeleton).toHaveTextContent(/^$/);
    expect(count('field')).toBe(2);
    expect(count('row')).toBeGreaterThan(0);
  });
});
