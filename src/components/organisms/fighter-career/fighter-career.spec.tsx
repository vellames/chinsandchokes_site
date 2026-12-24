import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import type { AnalysedFight, EventRef, FighterRating } from '@/modules/fights';
import { anAnalysed, aRating } from '@/modules/fights/testing/fighter-fixtures';
import {
  aFight,
  aFighter,
  anElo,
  aProfile,
  UFC,
} from '@/modules/fights/testing/in-memory-fight-repository';
import { FighterCareer } from './fighter-career';

const event = (name: string, date: string): EventRef => ({
  slug: name.toLowerCase().replace(' ', '-'),
  name,
  date,
  venue: null,
  city: null,
  promotion: UFC,
});

/** Braga beat Alves, who had 1700 that night, by split decision in 2026: 1500 to 1560. */
const WIN = anAnalysed({
  fight: aFight({
    slug: 'alves-vs-braga',
    event: event('UFC 2', '2026-05-09'),
    elo: anElo([1700, 1680], [1500, 1560]),
  }),
  elo: { before: 1500, after: 1560 },
});
/** Costa stopped Braga in 2024: 1530 to 1500. */
const LOSS = anAnalysed({
  fight: aFight({
    slug: 'costa-vs-braga',
    event: event('UFC 1', '2024-06-01'),
    fighters: { a: aFighter('Caio Costa'), b: aFighter('Bia Braga') },
    method: 'ko_tko',
    winner: 'a',
    elo: anElo([1600, 1630], [1530, 1500]),
  }),
  elo: { before: 1530, after: 1500 },
});

const braga = (
  fights: readonly AnalysedFight[],
  rating: FighterRating | null = aRating({ elo: 1560 }),
) => aProfile('Bia Braga', { fights, rating });

describe('FighterCareer', () => {
  it('renders nothing before the first ratings import', () => {
    const { container } = render(<FighterCareer fighter={braga([WIN, LOSS], null)} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing with a single rated night', () => {
    const { container } = render(<FighterCareer fighter={braga([WIN])} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing when no fight counted for our Elo', () => {
    const { container } = render(<FighterCareer fighter={braga([anAnalysed(), anAnalysed()])} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('opens with where the fighter stands against the peak', () => {
    render(<FighterCareer fighter={braga([WIN, LOSS])} />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'At the highest point of the career' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Our Elo right after each fight. Pick a point to see the night.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Round by round' })).toBeInTheDocument();
  });

  it('says how far below the peak an active fighter is today', () => {
    render(<FighterCareer fighter={braga([WIN, LOSS], aRating({ elo: 1540 }))} />);

    expect(
      screen.getByRole('heading', { level: 2, name: '20 points below the peak of May 9, 2026' }),
    ).toBeInTheDocument();
  });

  it('speaks of a fighter who left in the past', () => {
    render(<FighterCareer fighter={braga([WIN, LOSS], aRating({ active: false }))} />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Left at the highest point of the career' }),
    ).toBeInTheDocument();
  });

  it('draws the chart of the fighter, oldest fight first', async () => {
    const user = userEvent.setup();
    const { container } = render(<FighterCareer fighter={braga([WIN, LOSS])} />);
    const spoken = container.querySelector('[aria-live="polite"]');

    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('group', { name: /^Elo of Bia Braga after each fight/ })).toHaveFocus();
    expect(spoken).toHaveTextContent('Jun 1, 2024: Loss against Caio Costa, Elo 1500, −30');

    await user.keyboard('{ArrowRight}');
    expect(spoken).toHaveTextContent('May 9, 2026: Win against Ana Alves, Elo 1560, +60');
  });

  it('shows the night that won the most points and the one that lost the most', () => {
    render(<FighterCareer fighter={braga([WIN, LOSS])} />);

    const won = screen.getByText('Most points won').parentElement;
    expect(won).toHaveTextContent('+60');
    expect(won).toHaveTextContent('vs. Ana Alves, May 9, 2026');
    const lost = screen.getByText('Most points lost').parentElement;
    expect(lost).toHaveTextContent('−30');
    expect(lost).toHaveTextContent('vs. Caio Costa, Jun 1, 2024');
  });

  it('leaves out the points lost of a fighter who only went up', () => {
    const earlier = { ...WIN, fight: aFight({ event: event('UFC 1', '2024-06-01') }) };

    render(<FighterCareer fighter={braga([WIN, earlier])} />);

    expect(screen.getByText('Most points won')).toBeInTheDocument();
    expect(screen.queryByText('Most points lost')).not.toBeInTheDocument();
  });

  it('leaves out the points won of a fighter who only went down, and shows the biggest drop', () => {
    const later = {
      ...LOSS,
      fight: { ...LOSS.fight, event: event('UFC 2', '2026-05-09') },
      elo: { before: 1500, after: 1450 },
    };

    render(<FighterCareer fighter={braga([later, LOSS])} />);

    const lost = screen.getByText('Most points lost').parentElement;
    expect(lost).toHaveTextContent('−50');
    expect(lost).toHaveTextContent('vs. Caio Costa, May 9, 2026');
    expect(screen.queryByText('Most points won')).not.toBeInTheDocument();
  });

  it('lists the best wins by the Elo the opponent had that night, each linking to the fight', () => {
    render(<FighterCareer fighter={braga([WIN, LOSS])} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Best wins' })).toBeInTheDocument();
    expect(
      screen.getByText('The strongest fighters Bia Braga beat, by the Elo they had that night.'),
    ).toBeInTheDocument();
    const links = within(screen.getByRole('list')).getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute('href', '/fights/ufc-2/alves-vs-braga');
    expect(links[0]).toHaveTextContent('Ana Alves');
    expect(links[0]).toHaveTextContent('1700');
    expect(links[0]).toHaveTextContent('Elo that night');
    expect(links[0]).toHaveTextContent('Split decision, May 9, 2026');
  });

  it('has no best wins for a fighter who has not won a rated fight', () => {
    const later = { ...LOSS, fight: { ...LOSS.fight, event: event('UFC 2', '2026-05-09') } };

    render(<FighterCareer fighter={braga([later, LOSS])} />);

    expect(screen.queryByText('Best wins')).not.toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('marks on the chart when the fighter was the last to win a title fight', () => {
    const { container } = render(
      <FighterCareer
        fighter={braga([WIN, LOSS])}
        stretches={[
          { division: 'Lightweight', from: '2024-06-01', to: '2025-06-28' },
          { division: 'Welterweight', from: '2026-05-09', to: null },
        ]}
      />,
    );

    expect(screen.getByText('Lightweight title, Jun 1, 2024 to Jun 28, 2025')).toBeInTheDocument();
    expect(screen.getByText('Welterweight title, since May 9, 2026')).toBeInTheDocument();
    expect(screen.getByText(/until someone else won one in that division/)).toBeInTheDocument();
    const bands = container.querySelectorAll('[data-testid="title-stretch"]');
    expect(bands[0]?.getAttribute('class')).not.toBe(bands[1]?.getAttribute('class'));
  });

  it('says nothing about titles for a fighter who never won a title fight', () => {
    render(<FighterCareer fighter={braga([WIN, LOSS])} />);

    expect(screen.queryByText(/until someone else won one/)).not.toBeInTheDocument();
  });

  it('paints a title fight won in lime and shows the opponent of the picked night', () => {
    const belt = { ...WIN, fight: { ...WIN.fight, isTitle: true } };

    const { container } = render(<FighterCareer fighter={braga([belt, LOSS])} />);

    expect(container.querySelectorAll('circle.fill-lime').length).toBeGreaterThan(0);
    expect(screen.getByText('Elo 1700 that night')).toBeInTheDocument();
  });
});
