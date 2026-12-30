import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { describe, expect, it } from 'vitest';
import type { AnalysedFight, CareerBout, CareerEntry } from '@/modules/fights';
import { aBout, anAnalysed, aStint } from '@/modules/fights/testing/fighter-fixtures';
import { aFight, anElo } from '@/modules/fights/testing/in-memory-fight-repository';
import { CareerList } from './career-list';

const fight = (overrides: Partial<AnalysedFight> = {}): CareerEntry => {
  const entry = anAnalysed(overrides);
  return { kind: 'fight', date: entry.fight.event.date, entry };
};
const bout = (overrides: Partial<CareerBout> = {}): CareerEntry => {
  const entry = aBout(overrides);
  return { kind: 'bout', date: entry.date, entry };
};
/** A win that took corner b from 1500 to 1530, with the reason on record. */
const ratedWin = () =>
  fight({
    fight: aFight({ slug: 'alves-vs-braga', elo: anElo([1600, 1570], [1500, 1530]) }),
    elo: { before: 1500, after: 1530 },
  });

const show = (
  entries: readonly CareerEntry[],
  props: Partial<ComponentProps<typeof CareerList>> = {},
) =>
  render(
    <CareerList
      entries={entries}
      between={new Map()}
      stays={[]}
      name="Braga"
      recent={entries.length}
      {...props}
    />,
  );

/** How it ended is one line, the event and the day the next. */
const expectNight = (how: string, where: string) => {
  expect(screen.getByText(how)).toBeInTheDocument();
  expect(screen.getByText(where)).toBeInTheDocument();
};

describe('CareerList', () => {
  describe('a fight we analyse', () => {
    it('shows the result, the opponent with a link, how it ended and the night', () => {
      show([ratedWin()]);

      expect(screen.getByTitle('Win')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Ana Alves' })).toHaveAttribute(
        'href',
        '/fighters/ana-alves',
      );
      expectNight('Split decision', 'UFC 1, May 9, 2026');
    });

    it('shows the points and the Elo after, with the one before for a screen reader', () => {
      show([ratedWin()]);

      const row = screen.getByRole('listitem');
      expect(within(row).getByText('+30')).toBeInTheDocument();
      expect(row).toHaveTextContent(/, from 1500 to\s*1530/);
    });

    it("says the opponent's Elo that night, when the fight was rated", () => {
      show([ratedWin(), fight()]);

      const [rated, unrated] = screen.getAllByRole('listitem');
      expect(rated).toHaveTextContent('Elo 1600 that night');
      expect(unrated).not.toHaveTextContent('that night');
    });

    it('opens to say why the number moved', async () => {
      const user = userEvent.setup();
      const { container } = show([ratedWin()]);
      const details = container.querySelector('details');
      expect(details).not.toHaveAttribute('open');

      await user.click(screen.getByText('Why +30'));

      expect(details).toHaveAttribute('open');
      expect(details).toHaveTextContent('Why +30 against Ana Alves');
      expect(details).toHaveTextContent('Braga was the underdog by our Elo');
      expect(details).toHaveTextContent('Braga’s chance, by our Elo');
    });

    it('links to the rounds, naming the fight for a screen reader', () => {
      show([ratedWin()]);

      const link = screen.getByRole('link', { name: 'Round by round: Ana Alves, May 9, 2026' });
      expect(link).toHaveAttribute('href', '/fights/ufc-1/alves-vs-braga');
      expect(link).toHaveTextContent('Round by round');
    });

    it('links to the fight in other words when it has no rounds', () => {
      show([fight({ rounds: [] })]);

      expect(
        screen.getByRole('link', { name: 'See the fight: Ana Alves, May 9, 2026' }),
      ).toHaveTextContent('See the fight');
    });

    it("shows our AI judge's card and flags a different winner", () => {
      show([fight()]);

      expect(screen.getByRole('listitem')).toHaveTextContent('Our AI judge: Alves 29–28');
      expect(screen.getByText('Different winner')).toHaveClass('bg-lime');
    });

    it('does not flag a fight our AI judge scored for the same winner', () => {
      show([fight({ fight: aFight({ ai: { a: 28, b: 29 }, aiDisagrees: false }) })]);

      expect(screen.getByRole('listitem')).toHaveTextContent('Our AI judge: Braga 29–28');
      expect(screen.queryByText('Different winner')).not.toBeInTheDocument();
    });

    it('leaves our AI judge out when it did not score the fight', () => {
      show([fight({ fight: aFight({ ai: null, aiDisagrees: false }) })]);

      expect(screen.queryByText(/Our AI judge/)).not.toBeInTheDocument();
    });

    it('says the round and the time of a finish, and that the belt was on the line', () => {
      const ended = aFight({ method: 'ko_tko', endRound: 2, endSecond: 95, isTitle: true });

      show([fight({ fight: ended })]);

      expectNight('KO/TKO, round 2, 1:35', 'UFC 1, May 9, 2026');
      expect(screen.getByText('Title')).toBeInTheDocument();
    });

    it.each([
      ['decision_unanimous', 'Unanimous decision'],
      ['decision_majority', 'Majority decision'],
      ['submission', 'Submission, round 3, 5:00'],
      ['dq', 'Disqualification, round 3, 5:00'],
    ] as const)('writes %s as "%s"', (method, text) => {
      show([fight({ fight: aFight({ method }) })]);

      expectNight(text, 'UFC 1, May 9, 2026');
      expect(screen.queryByText('Title')).not.toBeInTheDocument();
    });

    it('shows a loss from the side of the fighter of the page', () => {
      show([fight({ corner: 'a' })]);

      expect(screen.getByTitle('Loss')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Bia Braga' })).toHaveAttribute(
        'href',
        '/fighters/bia-braga',
      );
    });

    it('shows a draw with only the night', () => {
      show([fight({ fight: aFight({ method: 'draw', winner: null }) })]);

      expect(screen.getByTitle('Draw')).toBeInTheDocument();
      expect(screen.getByText('UFC 1, May 9, 2026')).toBeInTheDocument();
    });

    it('says when a no contest was stopped', () => {
      const stopped = aFight({ method: 'no_contest', winner: null, endRound: 1, endSecond: 30 });

      show([fight({ fight: stopped })]);

      expect(screen.getByTitle('No contest')).toBeInTheDocument();
      expectNight('Round 1, 0:30', 'UFC 1, May 9, 2026');
    });

    it('shows no points for a fight that did not count for our Elo', () => {
      show([fight({ elo: null })]);

      expect(screen.getByRole('listitem')).not.toHaveTextContent(/from \d+ to/);
      expect(screen.queryByText(/^Why/)).not.toBeInTheDocument();
      expect(screen.getByRole('link', { name: /^Round by round/ })).toBeInTheDocument();
    });

    it('shows the points without a reason when the change is for a whole night', () => {
      const elo = { ...anElo([1600, 1570], [1500, 1530]), why: null };

      show([fight({ fight: aFight({ elo }), elo: { before: 1500, after: 1530 } })]);

      expect(screen.getByText('+30')).toBeInTheDocument();
      expect(screen.queryByText(/^Why/)).not.toBeInTheDocument();
    });

    it('gives no reason for points that are booked on another fight of the night', () => {
      show([fight({ fight: aFight({ elo: anElo([1600, 1570], [1500, 1530]) }), elo: null })]);

      expect(screen.queryByText(/^Why/)).not.toBeInTheDocument();
      expect(screen.queryByText('+30')).not.toBeInTheDocument();
    });
  });

  describe('a fight with no page here', () => {
    it('shows the result, the opponent, how it ended and the event, with nothing to open', () => {
      show([bout()]);

      expect(screen.getByTitle('Win')).toBeInTheDocument();
      expect(screen.getByText('Caio Costa')).toBeInTheDocument();
      expectNight('Decision', 'Jungle Fight 1, Jan 2, 2020');
      expect(screen.queryByRole('link')).not.toBeInTheDocument();
      expect(screen.queryByText(/Our AI judge/)).not.toBeInTheDocument();
      expect(screen.getByRole('listitem')).not.toHaveTextContent(/from \d+ to/);
    });

    it('links the opponent who has a page', () => {
      const { opponent } = aBout();

      show([bout({ opponent: { ...opponent, slug: 'caio-costa' } })]);

      expect(screen.getByRole('link', { name: 'Caio Costa' })).toHaveAttribute(
        'href',
        '/fighters/caio-costa',
      );
    });

    it('says the round and the time of a finish', () => {
      show([bout({ result: 'loss', method: 'ko_tko', endRound: 3, endSecond: 130 })]);

      expect(screen.getByTitle('Loss')).toBeInTheDocument();
      expectNight('KO/TKO, round 3, 2:10', 'Jungle Fight 1, Jan 2, 2020');
    });

    it('says only the round when the time is not on record', () => {
      show([bout({ method: 'submission', endRound: 1, endSecond: null })]);

      expectNight('Submission, round 1', 'Jungle Fight 1, Jan 2, 2020');
    });

    it('says only the method when the round is not on record', () => {
      show([bout({ method: 'dq', endRound: null, endSecond: null })]);

      expectNight('Disqualification', 'Jungle Fight 1, Jan 2, 2020');
    });

    it('shows only the day when nothing else is on record', () => {
      show([bout({ method: null, eventName: null })]);

      expect(screen.getByText('Jan 2, 2020')).toBeInTheDocument();
    });
  });

  describe('the team of the night', () => {
    it('says where the fighter trained that year, and when the move was that same year', () => {
      show([fight()], { stays: [aStint('Nova União', { from: 2026 })] });

      expect(
        screen.getByText('Braga trained at Nova União (joined that year)'),
      ).toBeInTheDocument();
    });

    it('lists at most two gyms, the main one first', () => {
      const stays = [
        aStint('Third Gym', { from: 2018 }),
        aStint('Second Gym', { from: 2019 }),
        aStint('Main Gym', { from: 2017, main: true }),
      ];

      show([fight()], { stays });

      expect(screen.getByText('Braga trained at Main Gym, Second Gym')).toBeInTheDocument();
    });

    it('says nothing about a fight from before the gyms we know', () => {
      show([bout()], { stays: [aStint('Nova União', { from: 2024 })] });

      expect(screen.queryByText(/trained at/)).not.toBeInTheDocument();
    });
  });

  describe('between fights', () => {
    it('says how the number moved before the next fight, so the rows add up', () => {
      const rated = aFight({ elo: anElo([1600, 1570], [1500, 1530]) });
      const between = new Map([[rated.id, { before: 1530, after: 1542 }]]);

      show([fight({ fight: rated, elo: { before: 1500, after: 1530 } })], { between });

      expect(screen.getAllByRole('listitem')).toHaveLength(1);
      expect(screen.getByRole('listitem')).toHaveTextContent('+12 before the next');
    });

    it('says nothing when the number did not move', () => {
      show([ratedWin()]);

      expect(screen.queryByText(/before the next/)).not.toBeInTheDocument();
    });
  });

  it('names the columns for the eye only, with the Elo ones when a fight was rated', () => {
    const head = () => document.querySelector('[aria-hidden="true"][data-testid="career-head"]');
    const { unmount } = show([ratedWin()]);
    expect(head()).toHaveTextContent('OpponentHow and wherePointsElo after');

    unmount();
    show([bout()]);

    expect(head()).toHaveTextContent('OpponentHow and where');
    expect(head()).not.toHaveTextContent('Points');
  });

  it('shows one cut at a time, with each fight in the page once', async () => {
    show([ratedWin(), bout({ result: 'loss' })]);
    expect(screen.getAllByText('Caio Costa')).toHaveLength(1);

    await userEvent.click(screen.getByRole('button', { name: 'Losses, 1 fight' }));

    expect(screen.getByRole('listitem')).toHaveTextContent('Caio Costa');
  });

  it('folds the fights before the most recent ones', () => {
    show([fight(), bout(), bout({ date: '2019-01-01' })], { recent: 1 });

    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Show 2 older fights' })).toBeInTheDocument();
  });

  it('lists the career in the order given', () => {
    show([fight(), bout()]);

    const rows = screen.getAllByRole('listitem');
    expect(rows).toHaveLength(2);
    expect(rows[0]).toHaveTextContent('Ana Alves');
    expect(rows[1]).toHaveTextContent('Caio Costa');
  });
});
