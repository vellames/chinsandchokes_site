import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aBout, anAnalysed } from '@/modules/fights/testing/fighter-fixtures';
import { aFight, aFighter, aProfile } from '@/modules/fights/testing/in-memory-fight-repository';
import { LatestFights } from './latest-fights';

const ANA = aFighter('Ana Alves');
const on = (date: string, opponent: string, winner: 'a' | 'b', isTitle = false) => {
  const fight = aFight({
    slug: `alves-vs-${opponent.toLowerCase()}`,
    fighters: { a: ANA, b: aFighter(`${opponent} Costa`) },
    winner,
    isTitle,
  });
  return anAnalysed({ fight: { ...fight, event: { ...fight.event, date } }, corner: 'a' });
};

const ana = aProfile('Ana Alves', {
  fights: [on('2026-05-09', 'Cia', 'a', true), on('2025-05-09', 'Dani', 'b')],
  bouts: [
    aBout({
      date: '2024-01-01',
      result: 'win',
      opponent: { ...aFighter('Eva Esteves'), slug: null },
    }),
  ],
});
const bia = aProfile('Bia Braga', {
  fights: ['2026', '2025', '2024', '2023', '2022', '2021'].map((year) =>
    on(`${year}-03-01`, `Rival${year}`, 'a'),
  ),
});

const column = (name: string) => {
  const list = screen.getByRole('list', { name });
  return within(list)
    .getAllByRole('listitem')
    .map((item) => item.textContent);
};

describe('LatestFights', () => {
  it('lists the latest fights of each, newest first, with the result in words', () => {
    render(<LatestFights fighters={[ana, bia]} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Latest fights' })).toBeInTheDocument();
    expect(column('Ana Alves, most recent first')).toEqual([
      'WWinBeat Cia CostaTitleMay 9, 2026',
      'LLossLost to Dani CostaMay 9, 2025',
      'WWinBeat Eva EstevesJan 1, 2024',
    ]);
  });

  it('stops at five fights', () => {
    render(<LatestFights fighters={[ana, bia]} />);

    expect(column('Bia Braga, most recent first')).toHaveLength(5);
    expect(screen.queryByText(/Rival2021/)).not.toBeInTheDocument();
  });

  it('opens the fight we cover round by round, and links nothing else', () => {
    render(<LatestFights fighters={[ana, bia]} />);

    expect(screen.getByRole('link', { name: 'Beat Cia Costa' })).toHaveAttribute(
      'href',
      '/fights/ufc-1/alves-vs-cia',
    );
    expect(screen.queryByRole('link', { name: 'Beat Eva Esteves' })).not.toBeInTheDocument();
  });

  it('says so when a fighter has no fight on record', () => {
    render(<LatestFights fighters={[ana, aProfile('Caio Costa')]} />);

    expect(screen.getByText('No fights on record.')).toBeInTheDocument();
  });

  it('renders nothing when neither has a fight', () => {
    const { container } = render(
      <LatestFights fighters={[aProfile('Caio Costa'), aProfile('Duda Dias')]} />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
