import type { Clock } from '@/application/ports/clock';

/** Test double for the Clock port: always the same instant. */
export class FixedClock implements Clock {
  constructor(private readonly instant: Date) {}

  now(): Date {
    return this.instant;
  }
}
