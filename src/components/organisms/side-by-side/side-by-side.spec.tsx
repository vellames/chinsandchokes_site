import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { AnalysedFight, Corner, CornerStats } from '@/modules/fights';
import { anAnalysed, aRating } from '@/modules/fights/testing/fighter-fixtures';
import { aFight, aProfile, aRound } from '@/modules/fights/testing/in-memory-fight-repository';
import { SideBySide } from './side-by-side';

/** Ten minutes of fighting from `corner`, with these totals split over two rounds. */
function tenMinutes(
  corner: Corner,
  mine: Partial<CornerStats>,
  theirs: Partial<CornerStats> = {},
  extra: Partial<AnalysedFight> = {},
): AnalysedFight {
  const other = corner === 'a' ? 'b' : 'a';
  const rounds = [aRound(1, 'a', { [corner]: mine, [other]: theirs }), aRound(2, 'a')];
  return anAnalysed({ fight: aFight({ rounds }), corner, rounds, ...extra });
}

const ANA = aProfile('Ana Alves', {
  rating: aRating({ elo: 1700, divisionRank: 3 }),
  official: [{ division: 'Lightweight', rank: 0, asOf: '2026-12-01' }],
  record: { wins: 10, losses: 2, draws: 0, noContests: 0, date: '2026-12-01' },
  birthDate: '1995-03-04',
  heightInches: 70,
  reachInches: 72,
  stance: 'Orthodox',
  fights: [
    tenMinutes(
      'a',
      {
        significantLanded: 40,
        significantAttempted: 80,
        takedownsLanded: 2,
        takedownsAttempted: 4,
        controlSeconds: 150,
      },
      { significantLanded: 20 },
      { elo: { before: 1650, after: 1690 } },
    ),
  ],
});

const BIA = aProfile('Bia Braga', {
  rating: aRating({ elo: 1600, divisionRank: null, division: 'Featherweight' }),
  official: [{ division: 'Bantamweight', rank: 4, asOf: '2026-12-01' }],
  record: { wins: 8, losses: 1, draws: 1, noContests: 0, date: '2026-12-01' },
  birthDate: '1998-11-20',
  heightInches: 66,
  reachInches: 68,
  stance: 'Southpaw',
  fights: [
    tenMinutes(
      'b',
      { significantLanded: 30, significantAttempted: 60 },
      { significantLanded: 10 },
      { elo: { before: 1500, after: 1750 } },
    ),
  ],
});

const NOBODY = aProfile('Caio Costa');

function line(label: string) {
  const row = screen.getByRole('rowheader', { name: new RegExp(`^${label}`) }).closest('tr');
  if (!row) throw new Error(`no row for ${label}`);
  const [a, b] = within(row).getAllByRole('cell');
  if (!a || !b) throw new Error(`row ${label} is missing a side`);
  return { a, b };
}

const values = (label: string) => {
  const { a, b } = line(label);
  return [a, b].map((cell) => cell.querySelector('[data-value]')?.textContent);
};

/** Which side of the row is in lime. */
const better = (label: string) => {
  const { a, b } = line(label);
  const lime = [a, b].map((cell) => cell.querySelector('.bg-lime') !== null);
  return lime[0] && lime[1] ? 'both' : lime[0] ? 'a' : lime[1] ? 'b' : null;
};

describe('SideBySide', () => {
  it('heads each side with the fighter and each group with what it is about', () => {
    render(<SideBySide a={ANA} b={BIA} comparable />);

    expect(screen.getByRole('heading', { level: 2, name: 'Tale of the tape' })).toBeInTheDocument();
    expect(screen.getAllByRole('columnheader').map((th) => th.textContent)).toEqual([
      'Alves',
      'Braga',
      'Our Elo',
      'Record',
      'BodyNo better or worse here',
      'In an average fightUFC, Contender Series and Road to UFC fights on this site',
    ]);
    expect(screen.getByText(/Alves on the left, Braga on the right/)).toHaveTextContent(
      'Lime marks the better number, where one is better.',
    );
  });

  it('puts the facts of both fighters in one row each', () => {
    render(<SideBySide a={ANA} b={BIA} comparable />);

    expect(values('Our Elo')).toEqual(['1700', '1600']);
    expect(values('Our ranking')).toEqual(['No. 3', 'Not ranked']);
    expect(line('Our ranking').a).toHaveTextContent('No. 3Lightweight');
    expect(line('Our ranking').b).toHaveTextContent('Not rankedFeatherweight');
    expect(values('In the UFC')).toEqual(['0–1', '1–0']);
    expect(values('UFC ranking')).toEqual(['Champion', 'No. 4 at Bantamweight']);
    expect(values('Professional record')).toEqual(['10–2', '8–1–1']);
    expect(values('Born')).toEqual(['Mar 4, 1995', 'Nov 20, 1998']);
    expect(values('Height')).toEqual(['5′10″', '5′6″']);
    expect(values('Reach')).toEqual(['72″', '68″']);
    expect(values('Stance')).toEqual(['Orthodox', 'Southpaw']);
  });

  it('takes the highest Elo from the whole career, today included', () => {
    render(<SideBySide a={ANA} b={BIA} comparable />);

    expect(values('Highest Elo')).toEqual(['1700', '1750']);
  });

  it('averages the stats of the fights on the site', () => {
    render(<SideBySide a={ANA} b={BIA} comparable />);

    expect(values('Significant strikes landed per minute')).toEqual(['4.0', '3.0']);
    expect(values('Significant strikes taken per minute')).toEqual(['2.0', '1.0']);
    expect(values('Significant strikes that land')).toEqual(['50%', '50%']);
    expect(values('Takedowns per 15 minutes')).toEqual(['3.0', '0.0']);
    expect(values('Time in control')).toEqual(['25%', '0%']);
  });

  it('marks the better number of each stat in lime, and none when they tie', () => {
    render(<SideBySide a={ANA} b={BIA} comparable />);

    expect(better('Our Elo')).toBe('a');
    expect(better('Highest Elo')).toBe('b');
    expect(better('Significant strikes landed per minute')).toBe('a');
    expect(better('Significant strikes that land')).toBeNull();
    expect(better('Takedowns per 15 minutes')).toBe('a');
    expect(better('Time in control')).toBe('a');
  });

  it('takes fewer strikes taken as the better number', () => {
    render(<SideBySide a={ANA} b={BIA} comparable />);

    expect(better('Significant strikes taken per minute')).toBe('b');
  });

  it('never marks a fact that is not a contest', () => {
    render(<SideBySide a={ANA} b={BIA} comparable />);

    for (const label of ['Our ranking', 'UFC ranking', 'Born', 'Height', 'Reach'])
      expect(better(label)).toBeNull();
  });

  it('marks no Elo when the two cannot be compared, but still marks the stats', () => {
    render(<SideBySide a={ANA} b={BIA} comparable={false} />);

    expect(values('Our Elo')).toEqual(['1700', '1600']);
    expect(better('Our Elo')).toBeNull();
    expect(better('Highest Elo')).toBeNull();
    expect(better('Significant strikes landed per minute')).toBe('a');
  });

  it('says "Unknown" where only one fighter has the fact, and marks neither', () => {
    render(<SideBySide a={ANA} b={NOBODY} comparable />);

    expect(values('Our Elo')).toEqual(['1700', 'Unknown']);
    expect(better('Our Elo')).toBeNull();
    expect(values('Born')).toEqual(['Mar 4, 1995', 'Unknown']);
    expect(values('Significant strikes landed per minute')).toEqual(['4.0', 'Unknown']);
    expect(better('Significant strikes landed per minute')).toBeNull();
  });

  it('leaves out the rows neither fighter has, and keeps the rankings', () => {
    render(<SideBySide a={NOBODY} b={aProfile('Duda Dias')} comparable />);

    expect(screen.getAllByRole('rowheader').map((th) => th.textContent)).toEqual([
      'Our ranking',
      'UFC rankingFor reference. It never feeds our Elo.',
    ]);
    expect(values('Our ranking')).toEqual(['Not ranked', 'Not ranked']);
    expect(values('UFC ranking')).toEqual(['Not ranked', 'Not ranked']);
  });

  it('has no Elo for a rated fighter with no rated fight on the site', () => {
    const unrated = aProfile('Caio Costa', { rating: aRating({ elo: 1500 }) });

    render(<SideBySide a={ANA} b={unrated} comparable />);

    expect(values('Our Elo')).toEqual(['1700', 'Unknown']);
    expect(values('Highest Elo')).toEqual(['1700', 'Unknown']);
  });

  it('shows no share for a stat that was never tried or measured', () => {
    const quiet = aProfile('Caio Costa', {
      fights: [tenMinutes('a', { controlSeconds: null }, { controlSeconds: null })],
    });

    render(<SideBySide a={ANA} b={quiet} comparable />);

    expect(values('Significant strikes that land')).toEqual(['50%', 'Unknown']);
    expect(better('Significant strikes that land')).toBeNull();
    expect(values('Significant strikes landed per minute')).toEqual(['4.0', '0.0']);
  });

  it('says which way each average is better, and draws both as bars from the middle', () => {
    render(<SideBySide a={ANA} b={BIA} comparable />);

    expect(line('Significant strikes landed per minute').a.closest('tr')).toHaveTextContent(
      'More is better',
    );
    expect(line('Significant strikes taken per minute').a.closest('tr')).toHaveTextContent(
      'Fewer is better',
    );
    const bars = (label: string) => {
      const { a, b } = line(label);
      return [a, b].map((cell) => cell.querySelector<HTMLElement>('[data-bar]')?.style.width);
    };
    // The bigger number fills its side; a share is drawn as what it is.
    expect(bars('Significant strikes landed per minute')).toEqual(['100%', '75%']);
    expect(bars('Time in control')).toEqual(['25%', '0%']);
    expect(bars('Reach')).toEqual([undefined, undefined]);
  });

  it('draws no bar where one side has no number', () => {
    render(<SideBySide a={ANA} b={NOBODY} comparable />);

    const { a } = line('Significant strikes landed per minute');
    expect(a.querySelector('[data-bar]')).toBeNull();
  });
});
