import { afterEach, describe, expect, it, vi } from 'vitest';
import { SystemClock } from './system-clock';

describe('SystemClock', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("reads the server's time, anew on every call", () => {
    vi.useFakeTimers({ now: new Date('2026-12-08T12:00:00Z') });
    const clock = new SystemClock();

    const first = clock.now();
    vi.advanceTimersByTime(60_000);

    expect(first).toEqual(new Date('2026-12-08T12:00:00Z'));
    expect(clock.now()).toEqual(new Date('2026-12-08T12:01:00Z'));
  });
});
