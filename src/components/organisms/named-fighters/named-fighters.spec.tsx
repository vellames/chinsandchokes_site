import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aFighter, aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { NamedFighters } from './named-fighters';

const CHAMPION = [{ division: 'Lightweight', rank: 0, asOf: '2026-12-01' }];

describe('NamedFighters', () => {
  it('renders nothing when the story names no fighter', () => {
    const { container } = render(<NamedFighters fighters={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('links one fighter to the page with the record', () => {
    render(<NamedFighters fighters={[{ ...aFighter('Ana Alves'), ranked: null }]} />);

    expect(screen.getByRole('heading', { name: 'The fighter in this story' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Ana Alves/ })).toHaveAttribute(
      'href',
      '/fighters/ana-alves',
    );
  });

  it('promises only the record for a fighter outside our ranking', () => {
    render(<NamedFighters fighters={[{ ...aFighter('Ana Alves'), ranked: null }]} />);

    expect(screen.getByText('Record and every fight')).toBeInTheDocument();
    expect(screen.queryByText('our Elo')).not.toBeInTheDocument();
  });

  it('shows the place in our ranking and the Elo of a ranked fighter', () => {
    const ranked = aRanked('Ana Alves', { elo: 1987, divisionRank: 3, division: 'Flyweight' });

    render(<NamedFighters fighters={[{ ...ranked.fighter, ranked }]} />);

    expect(screen.getByText('No. 3 at Flyweight in our ranking')).toBeInTheDocument();
    expect(screen.getByText('1987')).toBeInTheDocument();
    expect(screen.getByText('our Elo')).toBeInTheDocument();
  });

  it('says so when the fighter is the UFC champion', () => {
    const ranked = aRanked('Bia Braga', { official: CHAMPION });

    render(<NamedFighters fighters={[{ ...ranked.fighter, ranked }]} />);

    expect(
      screen.getByText('UFC champion. No. 1 at Lightweight in our ranking'),
    ).toBeInTheDocument();
  });

  it('lists several fighters under a plural title', () => {
    render(
      <NamedFighters
        fighters={[
          { ...aFighter('Ana Alves'), ranked: null },
          { ...aFighter('Bia Braga'), ranked: null },
        ]}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Fighters in this story' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});
