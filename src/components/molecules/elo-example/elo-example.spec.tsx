import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EloExample } from './elo-example';

const SERRA = {
  title: 'Matt Serra vs. Georges St-Pierre',
  href: '/fights/ufc-69-shootout/matt-serra-vs-georges-st-pierre',
  date: '2007-04-07',
  result: 'Serra by knockout, round 1',
  sides: [
    { name: 'Matt Serra', before: 1643, after: 2063 },
    { name: 'Georges St-Pierre', before: 2280, after: 2028 },
  ],
};

describe('EloExample', () => {
  it('names the fight, links to it and says when it was and how it ended', () => {
    render(<EloExample {...SERRA} />);

    const example = within(screen.getByRole('group', { name: SERRA.title }));
    expect(example.getByRole('link', { name: SERRA.title })).toHaveAttribute('href', SERRA.href);
    expect(example.getByText('Apr 7, 2007')).toBeInTheDocument();
    expect(example.getByText('Serra by knockout, round 1')).toBeInTheDocument();
  });

  it('shows the Elo of each fighter before and after, and by how much it moved', () => {
    render(<EloExample {...SERRA} />);

    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Matt Serra1643 to 2063+420',
      'Georges St-Pierre2280 to 2028−252',
    ]);
  });

  it('shows the note under the numbers, when there is one', () => {
    render(<EloExample {...SERRA}>Our Elo gave Serra 1 chance in 6.</EloExample>);

    expect(screen.getByText('Our Elo gave Serra 1 chance in 6.')).toBeInTheDocument();
  });

  it('can show a stretch with no fight, where there is nothing to link to', () => {
    render(<EloExample title="Khabib, two years out" sides={[SERRA.sides[0]!]} />);

    const example = within(screen.getByRole('group', { name: 'Khabib, two years out' }));
    expect(example.queryByRole('link')).not.toBeInTheDocument();
  });
});
