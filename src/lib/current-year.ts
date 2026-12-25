import { cacheLife } from 'next/cache';
import { site } from './site';

/** The year in Eastern Time. Cached for a day: a static page keeps being static and still turns the year. */
export async function currentYear(): Promise<string> {
  'use cache';
  cacheLife('days');
  return new Intl.DateTimeFormat('en-US', { year: 'numeric', timeZone: site.timeZone }).format(
    new Date(),
  );
}
