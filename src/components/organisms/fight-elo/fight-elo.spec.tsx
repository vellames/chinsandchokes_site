import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aFight, anElo } from '@/modules/fights/testing/in-memory-fight-repository';
import { FightElo } from './fight-elo';

describe('FightElo', () => {
  it('renders nothing for a fight that did not count for our Elo', () => {
    const { container } = render(<FightElo fight={aFight({ elo: null })} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('shows what the fight did to each number, the winner first', () => {
    render(<FightElo fight={aFight({ elo: anElo([1600, 1570], [1500, 1530]) })} />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'What it did to our Elo' }),
    ).toBeInTheDocument();
    const [first, second] = screen.getAllByRole('heading', { level: 3 });
    expect(within(first as HTMLElement).getByRole('link')).toHaveTextContent('Bia Braga');
    expect(within(second as HTMLElement).getByRole('link')).toHaveTextContent('Ana Alves');
    expect(screen.getByText('+30')).toBeInTheDocument();
    expect(screen.getByText('1500 to 1530')).toBeInTheDocument();
    expect(screen.getByText('−30')).toBeInTheDocument();
    expect(screen.getByText('1600 to 1570')).toBeInTheDocument();
  });

  it('links each fighter to the page and the explanation to the rankings', () => {
    render(<FightElo fight={aFight({ elo: anElo([1600, 1570], [1500, 1530]) })} />);

    expect(screen.getByRole('link', { name: 'Bia Braga' })).toHaveAttribute(
      'href',
      '/fighters/bia-braga',
    );
    expect(screen.getByRole('link', { name: 'Ana Alves' })).toHaveAttribute(
      'href',
      '/fighters/ana-alves',
    );
    expect(screen.getByRole('link', { name: 'How it works' })).toHaveAttribute(
      'href',
      '/rankings#how',
    );
  });

  it('says why each number moved, with the chance and the weight behind it', () => {
    render(<FightElo fight={aFight({ elo: anElo([1600, 1570], [1500, 1530], { weight: 20 }) })} />);

    expect(
      screen.getByText(/Braga was the underdog by our Elo, so the win was worth more\./),
    ).toBeInTheDocument();
    expect(screen.getByText('Braga’s chance, by our Elo')).toBeInTheDocument();
    expect(screen.getByText('44%')).toBeInTheDocument();
    expect(screen.getByText('Alves’s chance, by our Elo')).toBeInTheDocument();
    expect(screen.getByText('56%')).toBeInTheDocument();
    expect(screen.getAllByText('20 of 100')).toHaveLength(2);
  });

  it('says the change is for the whole night when a fighter fought more than once', () => {
    const elo = { ...anElo([1600, 1570], [1500, 1530]), why: null };

    render(<FightElo fight={aFight({ elo })} />);

    expect(
      screen.getAllByText(
        'There was more than one fight that night, so this is the change for the whole night.',
      ),
    ).toHaveLength(2);
    expect(screen.queryByText(/chance, by our Elo/)).not.toBeInTheDocument();
  });

  it('leaves out the fighter whose night is counted on a later fight', () => {
    const { sides } = anElo([1600, 1570], [1500, 1530]);

    render(<FightElo fight={aFight({ elo: { sides: { a: sides.a, b: null }, why: null } })} />);

    expect(screen.getByRole('link', { name: 'Ana Alves' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Bia Braga' })).not.toBeInTheDocument();
  });

  it('renders nothing when neither side has a number', () => {
    const { container } = render(
      <FightElo fight={aFight({ elo: { sides: { a: null, b: null }, why: null } })} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('keeps the order of the bout when nobody won', () => {
    const fight = aFight({
      method: 'draw',
      winner: null,
      elo: anElo([1600, 1595], [1500, 1505]),
    });

    render(<FightElo fight={fight} />);

    const [first, second] = screen.getAllByRole('heading', { level: 3 });
    expect(within(first as HTMLElement).getByRole('link')).toHaveTextContent('Ana Alves');
    expect(within(second as HTMLElement).getByRole('link')).toHaveTextContent('Bia Braga');
    expect(
      screen.getByText(/Our Elo expected Alves to win, so a draw costs a little\./),
    ).toBeInTheDocument();
  });
});
