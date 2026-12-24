import type { Locale } from '@/core/locale';
import { lookup, wordsFor } from './words';

/**
 * A weight class or a ranking list ("Lightweight", "Women's Flyweight", "Men's pound for pound") in the
 * reader's language. The data writes them in English; a name we don't know stays as it came.
 */
export function divisionName(name: string, locale: Locale): string {
  return lookup(wordsFor(locale).division, name) ?? name;
}

/** A stance ("Orthodox", "Southpaw") in the reader's language; one we don't know stays as it came. */
export function stanceName(stance: string, locale: Locale): string {
  return lookup(wordsFor(locale).stance, stance) ?? stance;
}
