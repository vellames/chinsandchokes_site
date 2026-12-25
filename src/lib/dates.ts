import { intlTag, type Locale } from '@/core/locale';
import { site } from './site';

const DATE = { month: 'short', day: 'numeric', year: 'numeric' } as const;

/** One formatter per language and shape: building them is the slow part. */
const formats = new Map<string, Intl.DateTimeFormat>();
function format(locale: Locale, name: string, options: Intl.DateTimeFormatOptions) {
  const key = `${locale}:${name}`;
  let found = formats.get(key);
  if (!found) {
    found = new Intl.DateTimeFormat(intlTag(locale), options);
    formats.set(key, found);
  }
  return found;
}

/** "Nov 22, 2026" in Eastern Time, written the way the language writes a date. */
export function formatDate(date: Date, locale: Locale): string {
  return format(locale, 'date', { ...DATE, timeZone: site.timeZone }).format(date);
}

/** "Nov 22, 2026, 3:05 PM EST". */
export function formatDateTime(date: Date, locale: Locale): string {
  return format(locale, 'dateTime', {
    ...DATE,
    timeZone: site.timeZone,
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(date);
}

/** A calendar day ("2026-05-09") as "May 9, 2026", without shifting it to another time zone. */
export function formatDay(day: string, locale: Locale): string {
  return format(locale, 'day', { ...DATE, timeZone: 'UTC' }).format(new Date(`${day}T00:00:00Z`));
}

/** The same day with the whole month, for a title: "July 9, 2020". */
export function formatLongDay(day: string, locale: Locale): string {
  return format(locale, 'longDay', { ...DATE, month: 'long', timeZone: 'UTC' }).format(
    new Date(`${day}T00:00:00Z`),
  );
}

/** The month of a calendar day: "Oct 2020". */
export function formatMonth(day: string, locale: Locale): string {
  return format(locale, 'month', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${day}T00:00:00Z`),
  );
}
