import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aFight, anElo } from '@/modules/fights/testing/in-memory-fight-repository';
import { FightList } from './fight-list';

describe('FightList', () => {
  it('links each fight to its page, saying how it ended', () => {
    render(<FightList fights={[aFight({ slug: 'alves-vs-braga' })]} />);

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/fights/ufc-1/alves-vs-braga');
    expect(link).toHaveTextContent('Lightweight. Split decision');
  });

  it('says when the belt was on the line', () => {
    render(<FightList fights={[aFight({ isTitle: true, method: 'ko_tko', endRound: 2 })]} />);

    expect(screen.getByRole('link')).toHaveTextContent('Lightweight title. KO/TKO in round 2');
  });

  it('puts the winner first and in bold, the loser muted', () => {
    render(<FightList fights={[aFight()]} />);

    const [winner, loser] = [screen.getByText('Bia Braga'), screen.getByText('Ana Alves')];
    expect(winner.compareDocumentPosition(loser)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(winner).toHaveClass('font-semibold');
    expect(winner).not.toHaveClass('text-muted');
    expect(loser).toHaveClass('text-muted');
    expect(loser).not.toHaveClass('font-semibold');
    expect(screen.getByTitle('Win').parentElement).toHaveTextContent('Bia Braga');
    expect(screen.getByTitle('Loss').parentElement).toHaveTextContent('Ana Alves');
  });

  it('shows what our Elo did to each fighter and the number after the fight', () => {
    render(<FightList fights={[aFight({ elo: anElo([1600, 1570], [1500, 1530]) })]} />);

    expect(screen.getByText('Our Elo')).toBeInTheDocument();
    const winner = within(screen.getByTitle('Win').parentElement as HTMLElement);
    expect(winner.getByText('+30')).toBeInTheDocument();
    expect(winner.getByText('1530')).toBeInTheDocument();
    const loser = within(screen.getByTitle('Loss').parentElement as HTMLElement);
    expect(loser.getByText('−30')).toBeInTheDocument();
    expect(loser.getByText('1570')).toBeInTheDocument();
  });

  it('shows no Elo for a fight that did not count', () => {
    render(<FightList fights={[aFight({ elo: null })]} />);

    expect(screen.queryByText('Our Elo')).not.toBeInTheDocument();
  });

  it('shows the number of only the fighter who has one', () => {
    const { sides } = anElo([1600, 1570], [1500, 1530]);

    render(<FightList fights={[aFight({ elo: { sides: { a: null, b: sides.b }, why: null } })]} />);

    expect(screen.getByText('1530')).toBeInTheDocument();
    expect(screen.queryByText('−30')).not.toBeInTheDocument();
  });

  it("shows our AI judge's card and flags a different winner", () => {
    render(<FightList fights={[aFight()]} />);

    expect(screen.getByRole('link')).toHaveTextContent('Our AI judge: Alves 29–28');
    expect(screen.getByText('Different winner')).toHaveClass('bg-lime');
  });

  it('does not flag a fight our AI judge scored for the same winner', () => {
    render(<FightList fights={[aFight({ ai: { a: 28, b: 29 }, aiDisagrees: false })]} />);

    expect(screen.getByRole('link')).toHaveTextContent('Our AI judge: Braga 29–28');
    expect(screen.queryByText('Different winner')).not.toBeInTheDocument();
  });

  it('says why there is no card when the fight ended in the first round', () => {
    render(
      <FightList
        fights={[aFight({ method: 'submission', endRound: 1, ai: null, aiDisagrees: false })]}
      />,
    );

    expect(screen.getByText('Ended before a full round')).toBeInTheDocument();
  });

  it('says so when our AI judge did not score a longer fight', () => {
    render(<FightList fights={[aFight({ ai: null, aiDisagrees: false })]} />);

    expect(screen.getByText('Not scored by our AI judge')).toBeInTheDocument();
  });

  it('leaves our AI judge out and opens the fight at the Elo when asked', () => {
    render(<FightList fights={[aFight({ slug: 'alves-vs-braga' })]} showJudge={false} />);

    expect(screen.getByRole('link')).toHaveAttribute('href', '/fights/ufc-1/alves-vs-braga#elo');
    expect(screen.queryByText(/Our AI judge/)).not.toBeInTheDocument();
    expect(screen.queryByText('Different winner')).not.toBeInTheDocument();
  });

  it('names the night only in a list that mixes cards', () => {
    const { rerender } = render(<FightList fights={[aFight()]} />);
    expect(screen.queryByText(/UFC 1/)).not.toBeInTheDocument();

    rerender(<FightList fights={[aFight()]} showEvent />);

    expect(screen.getByRole('link')).toHaveTextContent('UFC 1, May 9, 2026');
  });

  it('shows a draw for both, in the order of the bout', () => {
    render(<FightList fights={[aFight({ method: 'draw', winner: null })]} />);

    expect(screen.getByRole('link')).toHaveTextContent('Lightweight. Draw');
    const badges = screen.getAllByTitle('Draw');
    expect(badges).toHaveLength(2);
    expect(badges[0]?.parentElement).toHaveTextContent('Ana Alves');
    expect(badges[1]?.parentElement).toHaveTextContent('Bia Braga');
    expect(screen.getByText('Ana Alves')).toHaveClass('font-semibold');
  });

  it('shows a no contest for both', () => {
    render(<FightList fights={[aFight({ method: 'no_contest', winner: null, ai: null })]} />);

    expect(screen.getByRole('link')).toHaveTextContent('Lightweight. No contest');
    expect(screen.getAllByTitle('No contest')).toHaveLength(2);
  });

  it('shows one box per fight', () => {
    render(<FightList fights={[aFight(), aFight(), aFight()]} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });
});
