import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '@/i18n/client';
import { CLIENT_MESSAGES } from '@/i18n/messages/client';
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

  it('opens on the latest fight, without reading it aloud', () => {
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);

    expect(spoken(container)).toBeEmptyDOMElement();
    expect(screen.getByText('Win vs. Dani Dias')).toBeInTheDocument();
    expect(screen.getByText('May 9, 2026')).toBeInTheDocument();
    expect(screen.getByText('to Elo 1560')).toBeInTheDocument();
  });

  it('says how the picked fight ended and links to it, when it knows', () => {
    const [first, second, last] = POINTS as [EloChartPoint, EloChartPoint, EloChartPoint];
    render(
      <EloChart
        name="Bia Braga"
        points={[first, second, { ...last, how: 'Submission in round 2', href: '/fights/ufc-1/x' }]}
      />,
    );

    expect(screen.getByText('Submission in round 2')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Round by round' })).toHaveAttribute(
      'href',
      '/fights/ufc-1/x',
    );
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

  it('shows the picked fight in the panel, with a bigger dot', async () => {
    const user = userEvent.setup();
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);
    await user.tab();

    await user.keyboard('{ArrowRight}{ArrowRight}');

    expect(screen.getByText('Loss vs. Caio Costa')).toBeInTheDocument();
    expect(screen.getByText('−30')).toBeInTheDocument();
    expect(screen.getByText('Jun 1, 2024')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    const [first, picked] = wide(container).querySelectorAll('circle');
    expect(Number(picked?.getAttribute('r'))).toBeGreaterThan(Number(first?.getAttribute('r')));
  });

  it('keeps the picked fight when the chart loses focus', async () => {
    const user = userEvent.setup();
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);
    await user.tab();
    await user.keyboard('{ArrowRight}');

    await user.tab();

    expect(spoken(container)).toHaveTextContent('Mar 5, 2022');
    expect(screen.getByText('Win vs. Ana Alves')).toBeInTheDocument();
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

  it('keeps the fight after the pointer leaves, so the panel can be reached', () => {
    const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);
    const svg = wide(container);
    fireEvent.pointerDown(svg, { clientX: 60 });

    fireEvent.pointerLeave(svg, { pointerType: 'touch' });
    expect(spoken(container)).toHaveTextContent('Mar 5, 2022');

    fireEvent.pointerLeave(svg, { pointerType: 'mouse' });
    expect(spoken(container)).toHaveTextContent('Mar 5, 2022');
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

  describe('title fights', () => {
    const STRETCHES = [
      {
        from: '2024-06-01',
        to: '2025-06-01',
        label: 'Lightweight title, Jun 1, 2024 to Jun 1, 2025',
        tone: 0,
      },
      { from: '2026-05-09', to: null, label: 'Welterweight title, since May 9, 2026', tone: 1 },
    ];

    it('shades each stretch with a title and names it under the chart', () => {
      const { container } = render(
        <EloChart name="Bia Braga" points={POINTS} stretches={STRETCHES} />,
      );

      const bands = wide(container).querySelectorAll('[data-testid="title-stretch"]');
      expect(bands).toHaveLength(2);
      // From the day of the win to the day someone else won, on a chart that runs from 58 to 936.
      expect(Number(bands[0]?.getAttribute('x'))).toBeCloseTo(529.2, 0);
      expect(Number(bands[0]?.getAttribute('width'))).toBeCloseTo(210, 0);
      // An open one runs to the end of the chart.
      expect(Number(bands[1]?.getAttribute('x'))).toBeCloseTo(936, 0);
      expect(screen.getByText('Lightweight title, Jun 1, 2024 to Jun 1, 2025')).toBeInTheDocument();
      expect(screen.getByText('Welterweight title, since May 9, 2026')).toBeInTheDocument();
    });

    it('gives the stretches of one division the same strength of lime, and another to the next', () => {
      const again = {
        from: '2022-03-05',
        to: '2023-01-01',
        label: 'Lightweight title, before',
        tone: 0,
      };
      const { container } = render(
        <EloChart name="Bia Braga" points={POINTS} stretches={[again, ...STRETCHES]} />,
      );

      const [first, second, third] = wide(container).querySelectorAll(
        '[data-testid="title-stretch"]',
      );
      expect(first?.getAttribute('class')).toBe(second?.getAttribute('class'));
      expect(third?.getAttribute('class')).not.toBe(first?.getAttribute('class'));
    });

    it('shades nothing and names nothing without a stretch', () => {
      const { container } = render(<EloChart name="Bia Braga" points={POINTS} />);

      expect(container.querySelector('[data-testid="title-stretch"]')).not.toBeInTheDocument();
      expect(screen.queryByText('Title fight won')).not.toBeInTheDocument();
    });

    it('paints the dot of a title fight won in lime, and says so', () => {
      const [first, second, last] = POINTS as [EloChartPoint, EloChartPoint, EloChartPoint];
      const { container } = render(
        <EloChart name="Bia Braga" points={[first, second, { ...last, title: true }]} />,
      );

      const dots = wide(container).querySelectorAll('circle');
      expect(dots[2]).toHaveClass('fill-lime');
      expect(dots[0]).not.toHaveClass('fill-lime');
      expect(screen.getByText('Title fight won')).toBeInTheDocument();
    });
  });

  it("shows the opponent's face and Elo that night in the panel", () => {
    const [first, second, last] = POINTS as [EloChartPoint, EloChartPoint, EloChartPoint];
    render(
      <EloChart
        name="Bia Braga"
        points={[
          first,
          second,
          {
            ...last,
            opponentElo: 1700,
            face: { name: 'Dani Dias', shortName: 'Dias', photo: null, country: null },
          },
        ]}
      />,
    );

    expect(screen.getByText('Elo 1700 that night')).toBeInTheDocument();
    expect(screen.getByText('DD')).toBeInTheDocument();
  });

  it('puts what the page gives it under the panel', () => {
    render(
      <EloChart name="Bia Braga" points={POINTS}>
        <p>Most points won</p>
      </EloChart>,
    );

    expect(screen.getByText('Most points won')).toBeInTheDocument();
  });

  it('takes its words from the table of the language of the page', () => {
    const words = CLIENT_MESSAGES.pt.eloChart;

    render(
      <LocaleProvider locale="pt">
        <EloChart name="Bia Braga" points={POINTS} />
      </LocaleProvider>,
    );

    expect(screen.getByRole('group', { name: words.label('Bia Braga') })).toBeInTheDocument();
    expect(screen.getByText(words.versus('Win', 'Dani Dias'))).toBeInTheDocument();
    expect(screen.getByText(words.toElo(1560))).toBeInTheDocument();
  });
});
