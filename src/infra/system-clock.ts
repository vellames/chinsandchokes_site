import type { Clock } from '@/application/ports/clock';

/** Adapter: the server's clock. */
export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }
}
