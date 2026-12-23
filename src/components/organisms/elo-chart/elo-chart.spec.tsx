import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { EloChart, type EloChartPoint } from './elo-chart';

const POINTS: readonly EloChartPoint[] = [
  {
    date: '2022-03-05',
    day: 'Mar 5, 2022',
    elo: 1510,
    change: '+10',
    result: 'Win',
    won: true,
    opponent: 'Ana Alves',
  },
  {
    date: '2024-06-01',
    day: 'Jun 1, 2024',
    elo: 1480,
    change: '−30',
    result: 'Loss',
    won: false,
    opponent: 'Caio Costa',
  },
  {
    date: '2026-05-09',
    day: 'May 9, 2026',
    elo: 1560,
    change: '+80',
    result: 'Win',
    won: true,
    opponent: 'Dani Dias',
  },
];

const chart = () => screen.getByRole('group', { name: /^Elo of Bia Braga after each fight/ });
/** The chart is drawn twice, once per screen size; the wide one comes first. */
const wide = (container: HTMLElement) => {
  const svg = container.querySelector('svg');
  if (!svg) throw new Error('no chart was drawn');
  vi.spyOn(svg, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 1000, 320));
  return svg;
};
const spoken = (container: HTMLElement) => container.querySelector('[aria-live="polite"]');

describe('EloChart', () => {
  it('says how to read it and what the two kinds of dot mean', () => {
    render(<EloChart name="Bia Braga" points={POINTS} />);

    expect(chart()).toHaveAccessibleName(
      'Elo of Bia Braga after each fight. Use the left and right arrow keys to read it fight by fight.',
    );
    expect(screen.getByText('Won')).toBeInTheDocument();
    expect(screen.getByText(/Lost or\s+drew/)).toBeInTheDocument();
  });

  it('draws a dot per fight, the scale, the years in between and the latest number', () => {
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);

    const svg = wide(container);
    expect(svg.querySelectorAll('circle')).toHaveLength(3);
    const labels = [...svg.querySelectorAll('text')].map((text) => text.textContent);
    expect(labels).toEqual([
      '1450',
      '1500',
      '1550',
      '1600',
      '2023',
      '2024',
      '2025',
      '2026',
      '1560',
    ]);
  });

  it('fills the dot of a win and leaves the others hollow', () => {
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);

    const [won, lost] = wide(container).querySelectorAll('circle');
    expect(won).toHaveClass('fill-ink');
    expect(lost).toHaveClass('fill-card');
    expect(lost).not.toHaveClass('fill-ink');
  });

  it('shows no fight until one is picked', () => {
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);

    expect(spoken(container)).toBeEmptyDOMElement();
    expect(screen.queryByText('Win vs. Ana Alves')).not.toBeInTheDocument();
  });

  it('reads the fights one by one with the right arrow, from the first, and stops at the last', async () => {
    const user = userEvent.setup();
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);
    await user.tab();

    await user.keyboard('{ArrowRight}');
    expect(chart()).toHaveFocus();
    expect(spoken(container)).toHaveTextContent(
      'Mar 5, 2022: Win against Ana Alves, Elo 1510, +10',
    );

    await user.keyboard('{ArrowRight}');
    expect(spoken(container)).toHaveTextContent(
      'Jun 1, 2024: Loss against Caio Costa, Elo 1480, −30',
    );

    await user.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}');
    expect(spoken(container)).toHaveTextContent(
      'May 9, 2026: Win against Dani Dias, Elo 1560, +80',
    );
  });

  it('starts from the latest fight with the left arrow and stops at the first', async () => {
    const user = userEvent.setup();
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);
    await user.tab();

    await user.keyboard('{ArrowLeft}');
    expect(spoken(container)).toHaveTextContent('May 9, 2026: Win against Dani Dias');

    await user.keyboard('{ArrowLeft}{ArrowLeft}{ArrowLeft}');
    expect(spoken(container)).toHaveTextContent('Mar 5, 2022: Win against Ana Alves');
  });

  it('ignores the other keys', async () => {
    const user = userEvent.setup();
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);
    await user.tab();

    await user.keyboard('{ArrowDown}a');

    expect(spoken(container)).toBeEmptyDOMElement();
  });

  it('shows the picked fight in a card over both drawings, with a bigger dot', async () => {
    const user = userEvent.setup();
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);
    await user.tab();

    await user.keyboard('{ArrowRight}{ArrowRight}');

    expect(screen.getAllByText('Loss vs. Caio Costa')).toHaveLength(2);
    expect(screen.getAllByText('(−30)')).toHaveLength(2);
    expect(screen.getAllByText('Jun 1, 2024')).toHaveLength(2);
    const [first, picked] = wide(container).querySelectorAll('circle');
    expect(Number(picked?.getAttribute('r'))).toBeGreaterThan(Number(first?.getAttribute('r')));
  });

  it('forgets the picked fight when the chart loses focus', async () => {
    const user = userEvent.setup();
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);
    await user.tab();
    await user.keyboard('{ArrowRight}');

    await user.tab();

    expect(spoken(container)).toBeEmptyDOMElement();
    expect(screen.queryByText('Win vs. Ana Alves')).not.toBeInTheDocument();
  });

  it('picks the fight nearest to the pointer', () => {
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);
    const svg = wide(container);

    fireEvent.pointerMove(svg, { clientX: 930 });
    expect(spoken(container)).toHaveTextContent('May 9, 2026: Win against Dani Dias');

    fireEvent.pointerDown(svg, { clientX: 60 });
    expect(spoken(container)).toHaveTextContent('Mar 5, 2022: Win against Ana Alves');

    fireEvent.pointerMove(svg, { clientX: 520 });
    expect(spoken(container)).toHaveTextContent('Jun 1, 2024: Loss against Caio Costa');
  });

  it('lets go of the fight when the mouse leaves, but keeps it after a touch', () => {
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);
    const svg = wide(container);
    fireEvent.pointerDown(svg, { clientX: 60 });

    fireEvent.pointerLeave(svg, { pointerType: 'touch' });
    expect(spoken(container)).toHaveTextContent('Mar 5, 2022');

    fireEvent.pointerLeave(svg, { pointerType: 'mouse' });
    expect(spoken(container)).toBeEmptyDOMElement();
  });

  it('draws a single fight without years', () => {
    const { container } = render(<EloChart name="Bia Braga" points={POINTS.slice(0, 1)} />);

    const svg = wide(container);
    expect(svg.querySelectorAll('circle')).toHaveLength(1);
    expect([...svg.querySelectorAll('text')].at(-1)).toHaveTextContent('1510');
    expect(svg.textContent).not.toContain('2022');
  });

  it('draws nothing but the frame without fights', () => {
    const { container } = render(<EloChart name="Bia Braga" points={[]} />);

    const svg = wide(container);
    expect(svg.querySelectorAll('circle')).toHaveLength(0);
    expect(svg.querySelectorAll('text')).toHaveLength(0);
    expect(screen.getByText('Won')).toBeInTheDocument();
  });
});
