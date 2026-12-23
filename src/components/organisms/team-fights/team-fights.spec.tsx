import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { BoutResult, Fight, TeamFight } from '@/modules/fights';
import { aTeamRecord } from '@/modules/fights/testing/group-fixtures';
import { aFight, aFighter, anElo } from '@/modules/fights/testing/in-memory-fight-repository';
import { TeamFights } from './team-fights';

/** A fight of the team's fighter in corner b, who wins `aFight()`. */
const aTeamFight = (result: BoutResult = 'win', fight: Partial<Fight> = {}): TeamFight => ({
  fight: aFight(fight),
  corner: 'b',
  result,
});

const people = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    fighter: aFighter(`Fighter ${String.fromCharCode(65 + i)}`),
    record: { wins: count - i, losses: 1, draws: 0, noContests: 0 },
  }));

const section = (name: string) => {
  const found = screen.getByRole('heading', { name }).closest('section, div');
  if (!(found instanceof HTMLElement)) throw new Error(`no section for ${name}`);
  return within(found);
};

const view = (team: Parameters<typeof aTeamRecord>[0] = {}, total?: number) => {
  const record = aTeamRecord(team, total);
  return render(<TeamFights name="Nova União" team={record.team} total={record.total} />);
};

describe('TeamFights', () => {
  it('says how many fights count, from which years, and only for this team', () => {
    view();

    expect(screen.getByRole('heading', { level: 2, name: 'How its fights went' })).toBeVisible();
    expect(screen.getByText(/only the ones when we know/)).toHaveTextContent(
      '6 fights from 2019 to 2026, only the ones when we know the fighter trained at Nova União.',
    );
  });

  it.each([
    [1, '1 fight from'],
    [1234, '1,234 fights from'],
  ])('writes a total of %i as "%s"', (total, text) => {
    view({}, total);

    expect(screen.getByText(/only the ones when we know/)).toHaveTextContent(text);
  });

  it('counts the wins and the losses by how they ended', () => {
    view();

    const table = within(screen.getByRole('table'));
    const line = (method: string) =>
      within(table.getByRole('rowheader', { name: method }).closest('tr')!)
        .getAllByRole('cell')
        .map((td) => td.textContent);
    expect(table.getAllByRole('columnheader').map((th) => th.textContent)).toEqual([
      'Method',
      'Won',
      'Lost',
    ]);
    expect(line('KO/TKO')).toEqual(['1', '1']);
    expect(line('Submission')).toEqual(['1', '0']);
    expect(line('Decision')).toEqual(['2', '1']);
  });

  it('has no line for disqualifications when there was none', () => {
    view();

    expect(screen.queryByRole('rowheader', { name: 'Disqualification' })).not.toBeInTheDocument();
  });

  it.each([
    ['won', { wins: { ko_tko: 0, submission: 0, decision: 0, dq: 1 } }],
    ['lost', { losses: { ko_tko: 0, submission: 0, decision: 0, dq: 2 } }],
  ])('has a line for disqualifications when the team %s by one', (_, team) => {
    view(team);

    expect(screen.getByRole('rowheader', { name: 'Disqualification' })).toBeInTheDocument();
  });

  it('warns that the numbers run a little high', () => {
    view();

    expect(screen.getByText(/these numbers run a little high/)).toBeInTheDocument();
  });

  it('leaves the biggest wins out when no win has an Elo', () => {
    view();

    expect(screen.queryByRole('heading', { name: 'Biggest wins' })).not.toBeInTheDocument();
    expect(screen.queryByText(/By the opponent's Elo/)).not.toBeInTheDocument();
  });

  it("lists the biggest wins with the opponent's Elo on the night", () => {
    const win = aTeamFight('win', {
      slug: 'alves-vs-braga',
      elo: anElo([2105, 2080], [1900, 1950]),
    });

    view({ bestWins: [{ ...win, opponentElo: 2105 }] });

    const wins = section('Biggest wins');
    const link = wins.getByRole('link', { name: /Bia Braga beat Ana Alves/ });
    expect(link).toHaveAttribute('href', '/fights/ufc-1/alves-vs-braga');
    expect(link).toHaveTextContent('2105');
    expect(wins.getByText("By the opponent's Elo on the night.")).toBeInTheDocument();
  });

  it('lists who won the most for the team, with the record there', () => {
    view({ fighters: people(2) });

    const fighters = section('Who won the most here');
    expect(
      fighters.getByText('Wins and losses while training at Nova União, not the whole career.'),
    ).toBeInTheDocument();
    expect(
      fighters.getAllByRole('link').map((a) => [a.getAttribute('href'), a.textContent]),
    ).toEqual([
      ['/fighters/fighter-a', 'FAFighter A2–1'],
      ['/fighters/fighter-b', 'FBFighter B1–1'],
    ]);
    expect(screen.queryByText(/Show the other/)).not.toBeInTheDocument();
  });

  it('keeps the fighters after the tenth one tap away', () => {
    view({ fighters: people(12) });

    const rest = screen.getByText('Show the other 2').closest('details');
    expect(section('Who won the most here').getAllByRole('link')).toHaveLength(12);
    expect(within(rest!).getAllByRole('link')).toHaveLength(2);
    expect(within(rest!).getByRole('link', { name: /Fighter K/ })).toBeInTheDocument();
  });

  it('tells each of the latest fights from the side of the team', () => {
    view({
      fights: [
        aTeamFight('win', { slug: 'one', isTitle: true }),
        aTeamFight('loss', { slug: 'two', winner: 'a', method: 'ko_tko', endRound: 2 }),
        aTeamFight('draw', { slug: 'three', winner: null, method: 'draw' }),
        aTeamFight('no_contest', { slug: 'four', winner: null, method: 'no_contest' }),
      ],
    });

    const fights = section('Latest fights').getAllByRole('link');
    expect(fights.map((a) => a.getAttribute('href'))).toEqual([
      '/fights/ufc-1/one',
      '/fights/ufc-1/two',
      '/fights/ufc-1/three',
      '/fights/ufc-1/four',
    ]);
    expect(fights[0]).toHaveTextContent(
      'Bia Braga beat Ana Alves' + 'Split decision. UFC 1 (title fight), May 9, 2026',
    );
    expect(within(fights[0]!).getByTitle('Win')).toBeInTheDocument();
    expect(fights[1]).toHaveTextContent('Bia Braga lost to Ana Alves');
    expect(fights[1]).toHaveTextContent('. UFC 1, May 9, 2026');
    expect(within(fights[1]!).getByTitle('Loss')).toBeInTheDocument();
    expect(fights[2]).toHaveTextContent('Bia Braga drew with Ana Alves' + 'Draw. UFC 1');
    expect(fights[3]).toHaveTextContent('Bia Braga vs. Ana Alves' + 'No contest. UFC 1');
  });

  it('shows no Elo next to a fight outside the biggest wins', () => {
    view({ fights: [aTeamFight('win', { elo: anElo([2105, 2080], [1900, 1950]) })] });

    expect(section('Latest fights').getByRole('link')).not.toHaveTextContent('2105');
  });

  it('keeps the fights after the tenth one tap away', () => {
    view({ fights: Array.from({ length: 13 }, () => aTeamFight()) });

    const rest = screen.getByText('Show 3 more').closest('details');
    expect(section('Latest fights').getAllByRole('link')).toHaveLength(13);
    expect(within(rest!).getAllByRole('link')).toHaveLength(3);
  });

  it('has nothing to unfold with ten fights or fewer', () => {
    view({ fights: Array.from({ length: 10 }, () => aTeamFight()) });

    expect(section('Latest fights').getAllByRole('link')).toHaveLength(10);
    expect(screen.queryByText(/Show \d+ more/)).not.toBeInTheDocument();
  });
});
