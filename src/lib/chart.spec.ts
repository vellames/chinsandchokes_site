import { describe, expect, it } from 'vitest';
import { ticks } from './chart';

describe('ticks', () => {
  it.each([
    { low: 1510, high: 1690, expected: [1500, 1550, 1600, 1650, 1700] },
    { low: 1500, high: 1900, expected: [1500, 1600, 1700, 1800, 1900] },
    { low: 1480, high: 2130, expected: [1400, 1600, 1800, 2000, 2200] },
    { low: 1500, high: 2400, expected: [1500, 1750, 2000, 2250, 2500] },
    { low: 1000, high: 2900, expected: [1000, 1500, 2000, 2500, 3000] },
    { low: 0, high: 4100, expected: [0, 1000, 2000, 3000, 4000, 5000] },
  ])('from $low to $high are $expected', ({ low, high, expected }) => {
    expect(ticks(low, high)).toEqual(expected);
  });

  it('covers the whole range with round numbers', () => {
    const steps = ticks(1537, 1764);

    expect(steps[0]).toBeLessThanOrEqual(1537);
    expect(steps.at(-1)).toBeGreaterThanOrEqual(1764);
    expect(steps.every((step) => step % 50 === 0)).toBe(true);
  });

  it('is a single line for a flat range on a round number', () => {
    expect(ticks(1500, 1500)).toEqual([1500]);
  });
});
