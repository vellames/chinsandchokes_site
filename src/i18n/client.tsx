'use client';

import { createContext, type ReactNode, use } from 'react';
import { DEFAULT_LOCALE, type Locale } from '@/core/locale';
import { type ClientMessages, CLIENT_MESSAGES } from './messages/client';

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

/** The root layout tells the client components which language the page is in. */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}

export function useLocale(): Locale {
  return use(LocaleContext);
}

/** The words of the client components, in the language of the page. */
export function useT(): ClientMessages {
  return CLIENT_MESSAGES[useLocale()];
}
