import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NameCard } from './name-card';

const lines = (container: HTMLElement) =>
  [...container.querySelectorAll('text')].map((text) => text.textContent);
const sizes = (container: HTMLElement) =>
  [...container.querySelectorAll('text')].map((text) => Number(text.getAttribute('font-size')));

describe('NameCard', () => {
  it('sets a short name on one line', () => {
    const { container } = render(<NameCard name="Yan" />);

    expect(lines(container)).toEqual(['Yan']);
  });

  it('breaks a compound name in two lines of the same size', () => {
    const { container } = render(<NameCard name="Della Maddalena" />);

    const [first, second] = sizes(container);
    expect(lines(container)).toEqual(['Della', 'Maddalena']);
    expect(first).toBe(second);
  });

  it('sets a long name smaller than a short one', () => {
    const short = render(<NameCard name="Yan" />);
    const long = render(<NameCard name="Nurmagomedov" />);

    expect(sizes(long.container)[0]).toBeLessThan(sizes(short.container)[0] ?? 0);
  });

  it('is decoration: the name is always written next to it', () => {
    const { container } = render(<NameCard name="Yan" />);

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });
});
