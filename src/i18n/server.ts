import { locale as rootLocale } from 'next/root-params';
import { use } from 'react';
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/core/locale';
import { type Messages, MESSAGES } from './messages';

/**
 * The language of the page being rendered, for server components. It is the `[locale]` segment every page
 * lives under (src/proxy.ts puts it there, the address never shows it), read with `next/root-params`, so no
 * component has to be handed it.
 *
 * An async component awaits `getT()`; any other server component calls `useT()`. A client component cannot
 * import this file: it uses `@/i18n/client`.
 */
const known = (value: string | undefined): Locale => (isLocale(value) ? value : DEFAULT_LOCALE);

export async function getLocale(): Promise<Locale> {
  return known(await rootLocale());
}

export async function getT(): Promise<Messages> {
  return MESSAGES[await getLocale()];
}

export function useLocale(): Locale {
  return known(use(rootLocale()));
}

export function useT(): Messages {
  return MESSAGES[useLocale()];
}
