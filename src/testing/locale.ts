import { DEFAULT_LOCALE, type Locale } from '@/core/locale';

let current: Locale = DEFAULT_LOCALE;

/** The language the server components of a spec render in. `test/setup-*.ts` puts English back after each test. */
export const testLocale = {
  get: (): Locale => current,
  set(locale: Locale) {
    current = locale;
  },
  reset() {
    current = DEFAULT_LOCALE;
  },
};
