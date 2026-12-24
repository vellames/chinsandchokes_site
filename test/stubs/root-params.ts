import { testLocale } from '@/testing/locale';

/**
 * `next/root-params` only exists inside a Next build. In a spec the language comes from `testLocale`,
 * as a promise React can read at once (`status` and `value` are how `use` knows a promise is done), so a
 * component that reads the language still renders in one pass with Testing Library.
 */
export function locale(): Promise<string> {
  const value = testLocale.get();
  return Object.assign(Promise.resolve(value), { status: 'fulfilled' as const, value });
}
