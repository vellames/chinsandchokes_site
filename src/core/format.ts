import { intlTag, type Locale } from './locale';

/** "12,345" in English, "12.345" in Portuguese. */
export function formatNumber(value: number, locale: Locale, options?: Intl.NumberFormatOptions) {
  return value.toLocaleString(intlTag(locale), options);
}

/** The plural forms a language may ask for; `other` is the one every language has. */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

/** The right form for `count`: English has two, Russian has three, Japanese has one. */
export function plural(locale: Locale, count: number, forms: PluralForms): string {
  return forms[new Intl.PluralRules(intlTag(locale)).select(count)] ?? forms.other;
}
