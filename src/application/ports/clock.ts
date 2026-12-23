/** Port: what time it is. Use cases never call `new Date()` themselves, so tests can fix the time. */
export interface Clock {
  now(): Date;
}
