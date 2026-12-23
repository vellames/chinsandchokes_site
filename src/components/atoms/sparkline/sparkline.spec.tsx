import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Sparkline } from './sparkline';

const points = (container: HTMLElement) =>
  container.querySelector('polyline')?.getAttribute('points');

describe('Sparkline', () => {
  it('draws the values left to right, the highest at the top', () => {
    const { container } = render(<Sparkline values={[1500, 1600, 1550]} />);

    expect(points(container)).toBe('2,26 48,2 94,14');
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('draws a flat line through the middle when nothing changed', () => {
    const { container } = render(<Sparkline values={[1500, 1500]} />);

    expect(points(container)).toBe('2,14 94,14');
  });

  it('draws nothing with fewer than two values', () => {
    const { container } = render(<Sparkline values={[1500]} />);

    expect(container).toBeEmptyDOMElement();
  });
});
