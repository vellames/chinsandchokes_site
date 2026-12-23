import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { RankingList } from './ranking-list';

const ANA = aRanked('Ana Alves', {
  elo: 2104,
  division: 'Flyweight',
  divisionRank: 2,
  poundForPoundRank: 7,
  official: [{ division: 'Flyweight', rank: 0, asOf: '2026-12-01' }],
  lastFight: { date: '2026-11-01', change: { before: 2080, after: 2104 } },
});
const BIA = aRanked('Bia Braga', { elo: 1950, divisionRank: 5, poundForPoundRank: 30 });

const row = (name: string) => within(screen.getByRole('link', { name: new RegExp(name) }));

describe('RankingList', () => {
  it('lists the fighters in the order given, each linked to their page with the Elo', () => {
    render(<RankingList fighters={[ANA, BIA]} />);

    const links = screen.getAllByRole('link');
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      '/fighters/ana-alves',
      '/fighters/bia-braga',
    ]);
    expect(row('Ana Alves').getByText('2104')).toBeInTheDocument();
    expect(row('Bia Braga').getByText('1950')).toBeInTheDocument();
  });

  it('numbers a division list by the place in the division', () => {
    render(<RankingList fighters={[ANA]} />);

    expect(row('Ana Alves').getByText('2')).toBeInTheDocument();
    expect(row('Ana Alves').queryByText('7')).not.toBeInTheDocument();
    expect(screen.queryByText('No. 2 at Flyweight')).not.toBeInTheDocument();
  });

  it('numbers a pound for pound list by that place and names the division', () => {
    render(<RankingList fighters={[ANA]} showDivision />);

    expect(row('Ana Alves').getByText('7')).toBeInTheDocument();
    expect(row('Ana Alves').getByText('No. 2 at Flyweight')).toBeInTheDocument();
  });

  it("shows the place in the UFC's own ranking, or says there is none", () => {
    render(<RankingList fighters={[ANA, BIA]} />);

    expect(row('Ana Alves').getByText('UFC champion')).toBeInTheDocument();
    expect(row('Bia Braga').getByText('Not in the UFC top 15')).toBeInTheDocument();
  });

  it('has no column for the UFC ranking or the last fight in the narrow list', () => {
    render(<RankingList fighters={[ANA]} />);

    expect(screen.getByText('Our ranking')).toBeInTheDocument();
    expect(screen.getByText('Our Elo')).toBeInTheDocument();
    expect(screen.queryByText('UFC ranking')).not.toBeInTheDocument();
    expect(screen.queryByText('Last fight')).not.toBeInTheDocument();
    expect(screen.queryByText('+24')).not.toBeInTheDocument();
  });

  it('gives the UFC ranking and the change of the last fight their own columns in the wide list', () => {
    const fell = aRanked('Carla Costa', {
      lastFight: { date: '2026-10-01', change: { before: 1900, after: 1870 } },
    });

    render(<RankingList fighters={[ANA, fell]} wide />);

    expect(screen.getByText('UFC ranking')).toBeInTheDocument();
    expect(screen.getByText('Last fight')).toBeInTheDocument();
    expect(row('Ana Alves').getByText('+24')).toBeInTheDocument();
    expect(row('Ana Alves').getAllByText('UFC champion')).toHaveLength(2);
    expect(row('Carla Costa').getByText('−30')).toBeInTheDocument();
  });

  it('leaves the change empty for a fighter with no rated fight', () => {
    render(<RankingList fighters={[BIA]} wide />);

    expect(row('Bia Braga').queryByText(/^[+−]\d+$|^0$/)).not.toBeInTheDocument();
  });

  it('draws the last three years next to the Elo when it gets the trails', () => {
    render(<RankingList fighters={[ANA, BIA]} trails={{ 'ana-alves': [2000, 2080, 2104] }} />);

    expect(screen.getByText('Last fight, last 3 years')).toBeInTheDocument();
    expect(row('Ana Alves').getByText('+24')).toBeInTheDocument();
    const [ana, bia] = screen.getAllByRole('link');
    expect(ana?.querySelector('polyline')).toBeInTheDocument();
    expect(bia?.querySelector('polyline')).not.toBeInTheDocument();
  });
});
