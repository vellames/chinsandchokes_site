import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { type EloLine, EloLines } from './elo-lines';

const yan: EloLine = {
  key: 'yan',
  tone: 'main',
  points: [
    { date: '2020-01-01', elo: 1500 },
    { date: '2024-01-01', elo: 1700 },
  ],
};
const song: EloLine = {
  key: 'song',
  tone: 'second',
  points: [
    { date: '2021-01-01', elo: 1550 },
    { date: '2023-01-01', elo: 1600 },
  ],
};

const polylines = (container: HTMLElement) => [...container.querySelectorAll('polyline')];
const dots = (container: HTMLElement) => [...container.querySelectorAll('span.rounded-full')];
const yearAxis = (container: HTMLElement) =>
  [...(container.firstElementChild?.lastElementChild?.children ?? [])].map((y) => y.textContent);

describe('EloLines', () => {
  it('renders nothing without a single point', () => {
    const { container } = render(
      <EloLines label="Elo over time" lines={[{ key: 'yan', tone: 'main', points: [] }]} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('is one picture with a name, and gridlines with round numbers', () => {
    render(<EloLines label="Elo of Yan and Song over time" lines={[yan, song]} />);

    const chart = screen.getByRole('img', { name: 'Elo of Yan and Song over time' });
    for (const value of ['1500', '1550', '1600', '1650', '1700']) {
      expect(chart).toHaveTextContent(value);
    }
  });

  it('draws each career from left to right, higher numbers on top', () => {
    const { container } = render(<EloLines label="Elo" lines={[yan]} />);

    expect(polylines(container).map((line) => line.getAttribute('points'))).toEqual([
      '0,100 100,0',
    ]);
  });

  it('draws the main line last, over the other, and a dot at the end of each', () => {
    const { container } = render(<EloLines label="Elo" lines={[yan, song]} />);

    const [under, over] = polylines(container);
    expect(under).toHaveClass('stroke-edge');
    expect(over).toHaveClass('stroke-ink');
    expect(dots(container)).toHaveLength(2);
    expect(dots(container)[1]).toHaveStyle({ left: '100%', top: '0%' });
  });

  it('puts no dot on a line without points', () => {
    const { container } = render(
      <EloLines label="Elo" lines={[yan, { key: 'song', tone: 'second', points: [] }]} />,
    );

    expect(polylines(container)).toHaveLength(2);
    expect(dots(container)).toHaveLength(1);
  });

  it('labels every year after the first one', () => {
    const { container } = render(<EloLines label="Elo" lines={[yan]} />);

    expect(yearAxis(container)).toEqual(['2021', '2022', '2023', '2024']);
  });

  it('skips years on a long career so the labels do not crowd', () => {
    const career: EloLine = {
      key: 'long',
      tone: 'main',
      points: [
        { date: '2005-06-01', elo: 1500 },
        { date: '2025-06-01', elo: 2100 },
      ],
    };

    const { container } = render(<EloLines label="Elo" lines={[career]} />);

    expect(yearAxis(container)).toEqual(['2006', '2010', '2014', '2018', '2022']);
  });

  it('draws a single fight as one dot, with no year to label', () => {
    const debut: EloLine = {
      key: 'debut',
      tone: 'main',
      points: [{ date: '2024-05-09', elo: 1500 }],
    };

    const { container } = render(<EloLines label="Elo" lines={[debut]} />);

    expect(screen.getByRole('img', { name: 'Elo' })).toHaveTextContent('1500');
    expect(dots(container)).toHaveLength(1);
    expect(dots(container)[0]).toHaveStyle({ left: '0%' });
    expect(yearAxis(container)).toEqual([]);
  });
});
