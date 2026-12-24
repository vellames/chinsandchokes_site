import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { anAnalysed } from '@/modules/fights/testing/fighter-fixtures';
import { aFight, aRound } from '@/modules/fights/testing/in-memory-fight-repository';
import { FighterNumbers } from './fighter-numbers';

/** Ten minutes from corner b: 30 of 60 strikes, 15 taken, 1 of 4 takedowns, 2:30 in control. */
const TEN_MINUTES = [
  aRound(1, 'b', {
    a: { significantLanded: 15 },
    b: {
      significantLanded: 30,
      significantAttempted: 60,
      takedownsLanded: 1,
      takedownsAttempted: 4,
      controlSeconds: 150,
    },
  }),
  aRound(2, 'a'),
];

const stat = (label: string) => screen.getByText(label).closest('div');
const way = (label: string) =>
  within(screen.getByRole('row', { name: new RegExp(`^${label}`) }))
    .getAllByRole('cell')
    .map((cell) => cell.textContent);

describe('FighterNumbers', () => {
  describe('in an average fight', () => {
    it('shows the averages per minute and how often the fighter was accurate', () => {
      render(<FighterNumbers fights={[anAnalysed({ rounds: TEN_MINUTES })]} />);

      expect(
        screen.getByRole('heading', { level: 2, name: 'In an average fight' }),
      ).toBeInTheDocument();
      const landed = stat('significant strikes landed per minute');
      expect(landed).toHaveTextContent('3.0');
      expect(landed).toHaveTextContent('50% of the ones thrown');
      expect(stat('significant strikes taken per minute')).toHaveTextContent('1.5');
      const takedowns = stat('takedowns per 15 minutes');
      expect(takedowns).toHaveTextContent('1.5');
      expect(takedowns).toHaveTextContent('25% of the ones tried');
      expect(stat('of the time in control of the opponent')).toHaveTextContent('25%');
    });

    it('says how many minutes the averages come from', () => {
      render(<FighterNumbers fights={[anAnalysed({ rounds: TEN_MINUTES })]} />);

      expect(screen.getByText(/^From 10 minutes of fights on this site\./)).toBeInTheDocument();
    });

    it('leaves the accuracy out when nothing was thrown or tried', () => {
      render(<FighterNumbers fights={[anAnalysed()]} />);

      expect(stat('significant strikes landed per minute')).toHaveTextContent('0.0');
      expect(screen.queryByText(/of the ones thrown/)).not.toBeInTheDocument();
      expect(screen.queryByText(/of the ones tried/)).not.toBeInTheDocument();
    });

    it('leaves control out when nobody measured it', () => {
      const unmeasured = TEN_MINUTES.map((round) => ({
        ...round,
        stats: { a: round.stats.a, b: { ...round.stats.b, controlSeconds: null } },
      }));

      render(<FighterNumbers fights={[anAnalysed({ rounds: unmeasured })]} />);

      expect(screen.getByText('takedowns per 15 minutes')).toBeInTheDocument();
      expect(screen.queryByText('of the time in control of the opponent')).not.toBeInTheDocument();
    });

    it('is left out with less than five minutes of fights', () => {
      render(<FighterNumbers fights={[anAnalysed({ rounds: [] })]} />);

      expect(screen.queryByText('In an average fight')).not.toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'How the fights ended' })).toBeInTheDocument();
    });
  });

  describe('how the fights ended', () => {
    it('counts the wins and the losses by method', () => {
      const fights = [
        anAnalysed(),
        anAnalysed({ fight: aFight({ method: 'ko_tko' }) }),
        anAnalysed({ fight: aFight({ method: 'ko_tko' }), corner: 'a' }),
        anAnalysed({ fight: aFight({ method: 'submission' }), corner: 'a' }),
      ];

      render(<FighterNumbers fights={fights} />);

      const headers = screen.getAllByRole('columnheader').map((header) => header.textContent);
      expect(headers).toEqual(['Method', 'Won', 'Lost']);
      expect(way('KO/TKO')).toEqual(['1', '1']);
      expect(way('Submission')).toEqual(['0', '1']);
      expect(way('Decision')).toEqual(['1', '0']);
      expect(
        screen.getByText('Lime: won. Outline: lost. Only the fights on this site.'),
      ).toBeInTheDocument();
      expect(screen.getAllByTestId('ways-bar')).toHaveLength(3);
    });

    it('lists disqualifications only when there was one', () => {
      const { rerender } = render(<FighterNumbers fights={[anAnalysed()]} />);
      expect(screen.queryByRole('row', { name: /^Disqualification/ })).not.toBeInTheDocument();

      rerender(<FighterNumbers fights={[anAnalysed({ fight: aFight({ method: 'dq' }) })]} />);

      expect(way('Disqualification')).toEqual(['1', '0']);
    });

    it('shows zeros for a fighter with no fight here', () => {
      render(<FighterNumbers fights={[]} />);

      expect(way('KO/TKO')).toEqual(['0', '0']);
      expect(way('Decision')).toEqual(['0', '0']);
    });
  });

  describe('our AI judge', () => {
    const agreed = () =>
      anAnalysed({ fight: aFight({ ai: { a: 28, b: 29 }, aiDisagrees: false }) });

    it('says in how many decisions it picked the official winner', () => {
      render(<FighterNumbers fights={[anAnalysed(), agreed(), agreed()]} />);

      expect(
        screen.getByText(/Our AI judge picked the same winner as the official judges in/),
      ).toHaveTextContent(
        'Our AI judge picked the same winner as the official judges in 2 of 3 decisions.',
      );
    });

    it('writes one decision in the singular', () => {
      render(<FighterNumbers fights={[anAnalysed()]} />);

      expect(screen.getByText(/Our AI judge picked/)).toHaveTextContent('in 0 of 1 decision.');
    });

    it('says nothing without a decision it scored', () => {
      const fights = [
        anAnalysed({ fight: aFight({ method: 'ko_tko' }) }),
        anAnalysed({ fight: aFight({ ai: null, aiDisagrees: false }) }),
      ];

      render(<FighterNumbers fights={fights} />);

      expect(screen.queryByText(/Our AI judge picked/)).not.toBeInTheDocument();
    });
  });

  it('puts what the page gives it next to how the fights ended', () => {
    render(<FighterNumbers fights={[anAnalysed()]} aside={<h2>Teams over the years</h2>} />);

    expect(screen.getByRole('heading', { name: 'Teams over the years' })).toBeInTheDocument();
  });
});
