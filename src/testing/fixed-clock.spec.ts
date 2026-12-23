import { afterEach, describe, expect, it, vi } from 'vitest';
import { FixedClock } from './fixed-clock';

describe('FixedClock', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('always answers the instant it was given, however much time passes', () => {
    vi.useFakeTimers({ now: new Date('2026-12-08T12:00:00Z') });
    const instant = new Date('2026-11-22T12:00:00Z');
    const clock = new FixedClock(instant);

    vi.advanceTimersByTime(60_000);

    expect(clock.now()).toBe(instant);
  });
});
