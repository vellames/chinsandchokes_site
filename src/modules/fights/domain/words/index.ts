import type { Locale } from '@/core/locale';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { ja } from './ja';
import { pt } from './pt';
import { ru } from './ru';
import { zh } from './zh';
import { de } from './de';
import { nl } from './nl';
import { sv } from './sv';
import { id } from './id';
import { ko } from './ko';
import { cs } from './cs';
import { pl } from './pl';
import { tr } from './tr';

export type { CardAtFinish, RoundActions, WinMethod } from './en';

/** The shape every language fills in: the English table is the model. */
export type Words = typeof en;

const WORDS: Readonly<Record<Locale, Words>> = {
  en,
  pt,
  es,
  it,
  ru,
  fr,
  ja,
  zh,
  de,
  nl,
  sv,
  id,
  ko,
  cs,
  pl,
  tr,
};

export function wordsFor(locale: Locale): Words {
  return WORDS[locale];
}

/** The entry of a table for a name that comes from the data, or null when the table doesn't have it. */
export function lookup(table: Readonly<Record<string, string>>, name: string): string | null {
  return Object.hasOwn(table, name) ? (table[name] ?? null) : null;
}
