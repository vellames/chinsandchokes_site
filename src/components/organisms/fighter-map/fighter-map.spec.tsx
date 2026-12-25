import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { FighterStyle } from '@/modules/fights';
import { styleMap } from '@/modules/fights/domain/style';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { aStyle } from '@/modules/fights/testing/style-fixtures';
import { FighterMap } from './fighter-map';

const ANA = aStyle('Ana Alves', {
  distance: 900,
  clinch: 900,
  ground: 1800,
  control: { back: 400, clinch: 20 },
  significant: { head: 70, body: 20, leg: 10 },
});
const BIA = aStyle('Bia Braga', { distance: 3600, clinch: 0, ground: 0 });
const style = (over: Partial<FighterStyle> = {}): FighterStyle => {
  const map = styleMap([ANA, BIA], 'ana-alves');
  if (!map) throw new Error('no map');
  return { map, closest: { fighter: aFighter('Cia Costa'), star: true }, ...over };
};
const show = (over?: Partial<FighterStyle>) =>
  render(<FighterMap fighter={aFighter('Ana Alves')} style={style(over)} />);

describe('FighterMap', () => {
  it('says how much of a fight goes to the ground and in control, next to the average', () => {
    show();

    expect(screen.getByRole('heading', { name: 'Where that control happens' })).toBeInTheDocument();
    expect(
      screen.getByText(
        "Ana Alves's fights go to the ground more than most. In a 15-minute fight, Alves controls 1:45. The average fighter controls 0:53.",
      ),
    ).toBeInTheDocument();
  });

  it('splits the fight in distance, clinch and ground', () => {
    show();

    const places = within(screen.getByRole('list', { name: 'Where the fights take place' }));
    expect(places.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      '25% Distance',
      '25% Clinch',
      '50% Ground',
    ]);
    expect(
      screen.getByText('Average fighter: 63% at distance, 13% in the clinch, 25% on the ground.'),
    ).toBeInTheDocument();
  });

  it('lists the time in control by position, and the strikes by target', () => {
    show();

    const row = (name: RegExp) => screen.getByRole('row', { name });
    expect(row(/^Back/)).toHaveTextContent('1:40');
    expect(row(/^Back/)).toHaveTextContent('Average fighter: 0:50');
    expect(row(/^Mount/)).toHaveTextContent('0:00');
    expect(row(/^Head/)).toHaveTextContent('70%');
    expect(row(/^Legs/)).toHaveTextContent('10%');
  });

  it('leads to who fights alike', () => {
    show();

    const link = screen.getByRole('link', { name: /Who fights like Ana Alves\?/ });
    expect(link).toHaveAttribute('href', '/fighters/ana-alves/similar');
    expect(link).toHaveTextContent('Among the stars, Cia Costa is the closest');
  });

  it('says "the closest" alone when it is not a star, and nothing with nobody to compare', () => {
    const { unmount } = show({ closest: { fighter: aFighter('Cia Costa'), star: false } });
    expect(screen.getByRole('link')).toHaveTextContent('Cia Costa is the closest');
    expect(screen.getByRole('link')).not.toHaveTextContent('stars');
    unmount();

    show({ closest: null });
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
