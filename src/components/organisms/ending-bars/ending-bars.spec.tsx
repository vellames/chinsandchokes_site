import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EndingBars } from './ending-bars';

const ROWS = [
  { label: 'Heavyweight', fights: 1000, knockouts: 520, submissions: 140, decisions: 335 },
  { label: 'Flyweight', fights: 3, knockouts: 0, submissions: 1, decisions: 2 },
];

describe('EndingBars', () => {
  it('has a row per group with the fights and the share of each ending', () => {
    render(<EndingBars name="Division" rows={ROWS} />);

    expect(screen.getAllByRole('columnheader').map((th) => th.textContent)).toEqual([
      'Division',
      'Fights',
      'KO/TKO',
      'Submission',
      'Judges',
    ]);
    const cells = (name: string) =>
      within(screen.getByRole('rowheader', { name }).closest('tr') as HTMLElement)
        .getAllByRole('cell')
        .map((td) => td.textContent);
    expect(cells('Heavyweight')).toEqual(['1,000', '52%', '14%', '34%']);
    expect(cells('Flyweight')).toEqual(['3', '0%', '33%', '67%']);
  });

  it('draws the three shares as one bar, hidden from screen readers', () => {
    const { container } = render(<EndingBars name="Division" rows={ROWS.slice(0, 1)} />);

    const bar = container.querySelector('tbody [aria-hidden="true"]');
    expect([...(bar?.children ?? [])].map((part) => (part as HTMLElement).style.width)).toEqual([
      '52%',
      '14%',
      '33.5%',
    ]);
  });
});
