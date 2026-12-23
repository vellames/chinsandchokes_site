import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Round } from '@/modules/fights';
import { aFight, aRound } from '@/modules/fights/testing/in-memory-fight-repository';
import { RoundPanel } from './round-panel';

/** The numbers of one stat, read as a screen reader does: "Alves: 12", "Braga: 4". */
function stat(label: string) {
  const row = screen.getByText(label).parentElement;
  if (!row) throw new Error(`no row for ${label}`);
  return within(row)
    .getAllByRole('definition')
    .map((cell) => cell.textContent);
}

/** The two bars of one stat, which are drawn for the eye only. */
function bars(label: string) {
  const row = screen.getByText(label).parentElement;
  if (!row) throw new Error(`no row for ${label}`);
  return within(row)
    .getAllByRole('definition', { hidden: true })
    .filter((cell) => cell.getAttribute('aria-hidden') === 'true')
    .map((cell) => cell.firstElementChild);
}

/** Everything drawn on the timeline, the parts hidden from screen readers included. */
const drawn = () =>
  within(screen.getByRole('list', { name: 'Takedown attempts' })).getAllByRole('listitem', {
    hidden: true,
  });

describe('RoundPanel', () => {
  it('titles the round and tells it from the numbers', () => {
    const round = aRound(1, 'a', { a: { significantLanded: 12 }, b: { significantLanded: 4 } });
    const fight = aFight({ rounds: [round, aRound(2, 'b'), aRound(3, 'a')] });

    render(<RoundPanel fight={fight} round={round} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Round 1: Alves' })).toBeInTheDocument();
    expect(screen.getByText(/^Alves landed 12 significant strikes to 4\./)).toBeInTheDocument();
  });

  it('compares both fighters stat by stat', () => {
    const round = aRound(1, 'a', {
      a: { headLanded: 12, bodyLanded: 3, legLanded: 2, takedownsLanded: 1, controlSeconds: 95 },
      b: { headLanded: 4, bodyLanded: 0, legLanded: 6, takedownsLanded: 0, controlSeconds: 0 },
    });

    render(<RoundPanel fight={aFight()} round={round} />);

    expect(stat('Head strikes')).toEqual(['Alves: 12', 'Braga: 4']);
    expect(stat('Body strikes')).toEqual(['Alves: 3', 'Braga: 0']);
    expect(stat('Leg strikes')).toEqual(['Alves: 2', 'Braga: 6']);
    expect(stat('Takedowns')).toEqual(['Alves: 1', 'Braga: 0']);
    expect(stat('Control')).toEqual(['Alves: 1:35', 'Braga: 0:00']);
  });

  it('leaves control out when nobody measured it', () => {
    const round = aRound(1, 'a', { a: { controlSeconds: null }, b: { controlSeconds: 20 } });

    render(<RoundPanel fight={aFight()} round={round} />);

    expect(screen.queryByText('Control')).not.toBeInTheDocument();
    expect(screen.getByText('Takedowns')).toBeInTheDocument();
  });

  it('draws each bar against the higher number of the stat', () => {
    const round = aRound(1, 'a', { a: { headLanded: 10 }, b: { headLanded: 5 } });

    render(<RoundPanel fight={aFight()} round={round} />);

    const [a, b] = bars('Head strikes');
    expect(a).toHaveStyle({ width: '100%' });
    expect(b).toHaveStyle({ width: '50%' });
  });

  it('needs a full minute of control to fill the bar', () => {
    const round = aRound(1, 'a', { a: { controlSeconds: 15 }, b: { controlSeconds: 0 } });

    render(<RoundPanel fight={aFight()} round={round} />);

    const [a] = bars('Control');
    expect(a).toHaveStyle({ width: '25%' });
  });

  it('says who our AI judge gave the round to, how sure it was and why', () => {
    const round: Round = {
      ...aRound(2, 'b'),
      ai: {
        winner: 'b',
        score: { a: 9, b: 10 },
        confidence: 0.726,
        factors: ['head strikes', 'control'],
      },
    };

    render(<RoundPanel fight={aFight()} round={round} />);

    expect(screen.getByText(/Our AI judge gave it to/).closest('p')).toHaveTextContent(
      'Our AI judge gave it to Braga and was 73% sure. What moved it most: head strikes, control.',
    );
  });

  it('says so when our AI judge had the round even, and skips the reasons when it has none', () => {
    const round: Round = {
      ...aRound(1, 'a'),
      ai: { winner: null, score: { a: 10, b: 10 }, confidence: 0.5, factors: [] },
    };

    render(<RoundPanel fight={aFight()} round={round} />);

    const text = screen.getByText(/Our AI judge gave it to/).closest('p');
    expect(text).toHaveTextContent('Our AI judge gave it to neither fighter and was 50% sure.');
    expect(text).not.toHaveTextContent('What moved it most');
  });

  it('explains that judges do not score the round of the finish', () => {
    const round = aRound(2, null);
    const fight = aFight({ method: 'ko_tko', winner: 'a', endRound: 2, endSecond: 100 });

    render(<RoundPanel fight={fight} round={round} />);

    expect(screen.getByRole('heading', { name: 'Round 2: the finish' })).toBeInTheDocument();
    expect(
      screen.getByText('Judges only score rounds that finish, so this one has no score.'),
    ).toBeInTheDocument();
  });

  it('explains what our AI judge needs when it could not score a full round', () => {
    render(<RoundPanel fight={aFight()} round={aRound(1, null)} />);

    expect(screen.getByText(/Our AI judge didn't score this round/)).toHaveTextContent(
      "It needs complete stats and five-minute rounds under today's rules.",
    );
  });

  it('uses the full names when both fighters share the short one', () => {
    const fight = aFight({
      fighters: {
        a: { ...aFight().fighters.a, name: 'Ana Silva', shortName: 'Silva' },
        b: { ...aFight().fighters.b, name: 'Bia Silva', shortName: 'Silva' },
      },
    });

    render(<RoundPanel fight={fight} round={aRound(1, 'a', { a: { headLanded: 2 } })} />);

    expect(stat('Head strikes')).toEqual(['Ana Silva: 2', 'Bia Silva: 0']);
  });

  describe('takedown timeline', () => {
    const TAKEDOWNS = [
      { corner: 'a', second: 65, landed: true },
      { corner: 'b', second: 200, landed: false },
    ] as const;

    it('marks every attempt with the time, the fighter and how it went', () => {
      render(<RoundPanel fight={aFight()} round={{ ...aRound(1, 'a'), takedowns: TAKEDOWNS }} />);

      expect(screen.getByText('Takedowns, minute by minute')).toBeInTheDocument();
      expect(screen.getByTitle('1:05 Alves, landed')).toHaveTextContent('1:05: Alves, landed');
      expect(screen.getByTitle('3:20 Braga, stopped')).toHaveTextContent('3:20: Braga, stopped');
      expect(screen.getByText('Filled: landed. Outline: stopped.')).toBeInTheDocument();
    });

    it('fills the mark of a takedown that landed and outlines one that was stopped', () => {
      render(<RoundPanel fight={aFight()} round={{ ...aRound(1, 'a'), takedowns: TAKEDOWNS }} />);

      expect(screen.getByTitle('1:05 Alves, landed')).toHaveClass('bg-ink');
      expect(screen.getByTitle('3:20 Braga, stopped')).not.toHaveClass('bg-ink');
    });

    it('places each mark along the five minutes, one line per fighter', () => {
      const takedowns = [
        { corner: 'a', second: 0, landed: true },
        { corner: 'b', second: 150, landed: true },
        { corner: 'b', second: 300, landed: false },
      ] as const;

      render(<RoundPanel fight={aFight()} round={{ ...aRound(1, 'a'), takedowns }} />);

      expect(screen.getByTitle('0:00 Alves, landed')).toHaveStyle({ left: '4%', top: '32px' });
      expect(screen.getByTitle('2:30 Braga, landed')).toHaveStyle({ left: '50%', top: '72px' });
      expect(screen.getByTitle('5:00 Braga, stopped')).toHaveStyle({ left: '96%' });
    });

    it('shades the time that was never fought when the round ended early', () => {
      const early = { ...aRound(1, 'a'), seconds: 150, takedowns: TAKEDOWNS.slice(0, 1) };
      const full = { ...aRound(1, 'a'), takedowns: TAKEDOWNS.slice(0, 1) };

      const { unmount } = render(<RoundPanel fight={aFight()} round={early} />);
      const withShade = drawn().length;
      unmount();
      render(<RoundPanel fight={aFight()} round={full} />);

      expect(withShade).toBe(drawn().length + 1);
    });

    it.each([
      ['the timeline does not match the official count', { takedowns: null }],
      ['nobody tried a takedown', { takedowns: [] }],
      ['we do not know how long the round lasted', { takedowns: TAKEDOWNS, seconds: null }],
      ['the round was longer than five minutes', { takedowns: TAKEDOWNS, seconds: 600 }],
    ])('is left out when %s', (_, extra) => {
      render(<RoundPanel fight={aFight()} round={{ ...aRound(1, 'a'), ...extra }} />);

      expect(screen.queryByText('Takedowns, minute by minute')).not.toBeInTheDocument();
      expect(screen.queryByRole('list', { name: 'Takedown attempts' })).not.toBeInTheDocument();
    });
  });
});
