import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { RoundExplorer } from './round-explorer';

const ROUNDS = [1, 2, 3].map((number) => ({ number, panel: <p>Story of round {number}</p> }));

const tab = (round: number) => screen.getByRole('tab', { name: `Round ${round}` });
const selected = () => screen.getByRole('tab', { selected: true });

describe('RoundExplorer', () => {
  it('opens on the round asked for and keeps the other panels in the page, hidden', () => {
    render(<RoundExplorer rounds={ROUNDS} initial={2} />);

    expect(screen.getByRole('tablist', { name: 'Choose a round' })).toBeInTheDocument();
    expect(selected()).toHaveTextContent('R2');
    expect(screen.getByRole('tabpanel', { name: 'Round 2' })).toHaveTextContent('Story of round 2');
    expect(screen.getByText('Story of round 1')).not.toBeVisible();
    expect(screen.getByText('Story of round 3')).not.toBeVisible();
  });

  it('ties each tab to its panel', () => {
    render(<RoundExplorer rounds={ROUNDS} initial={1} />);

    const panel = screen.getByRole('tabpanel', { name: 'Round 1' });

    expect(tab(1)).toHaveAttribute('aria-controls', panel.id);
    expect(panel).toHaveAttribute('aria-labelledby', tab(1).id);
  });

  it('shows the round that was clicked', async () => {
    const user = userEvent.setup();
    render(<RoundExplorer rounds={ROUNDS} initial={1} />);

    await user.click(tab(3));

    expect(selected()).toBe(tab(3));
    expect(screen.getByText('Story of round 3')).toBeVisible();
    expect(screen.getByText('Story of round 1')).not.toBeVisible();
  });

  it('lets only the open tab take the Tab key', () => {
    render(<RoundExplorer rounds={ROUNDS} initial={2} />);

    expect(tab(2)).toHaveAttribute('tabindex', '0');
    expect(tab(1)).toHaveAttribute('tabindex', '-1');
    expect(tab(3)).toHaveAttribute('tabindex', '-1');
  });

  it('moves with the arrow keys and takes the focus along', async () => {
    const user = userEvent.setup();
    render(<RoundExplorer rounds={ROUNDS} initial={1} />);
    tab(1).focus();

    await user.keyboard('{ArrowRight}');

    expect(selected()).toBe(tab(2));
    expect(tab(2)).toHaveFocus();

    await user.keyboard('{ArrowLeft}');

    expect(selected()).toBe(tab(1));
    expect(tab(1)).toHaveFocus();
  });

  it('goes around from the last round to the first and back', async () => {
    const user = userEvent.setup();
    render(<RoundExplorer rounds={ROUNDS} initial={3} />);
    tab(3).focus();

    await user.keyboard('{ArrowRight}');

    expect(selected()).toBe(tab(1));

    await user.keyboard('{ArrowLeft}');

    expect(selected()).toBe(tab(3));
  });

  it('ignores the other keys', async () => {
    const user = userEvent.setup();
    render(<RoundExplorer rounds={ROUNDS} initial={2} />);
    tab(2).focus();

    await user.keyboard('{ArrowDown}a');

    expect(selected()).toBe(tab(2));
  });

  it('has nothing to move to without rounds', () => {
    render(<RoundExplorer rounds={[]} initial={1} />);

    expect(screen.queryByRole('tab')).not.toBeInTheDocument();
    expect(screen.queryByRole('tabpanel')).not.toBeInTheDocument();
  });
});
