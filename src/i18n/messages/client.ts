import type { Locale } from '@/core/locale';
import { client as en } from './en/client';
import { client as es } from './es/client';
import { client as fr } from './fr/client';
import { client as it } from './it/client';
import { client as ja } from './ja/client';
import { client as pt } from './pt/client';
import { client as ru } from './ru/client';
import { client as zh } from './zh/client';

/** Only the `client` namespace of each language: this is all the browser downloads. */
export type ClientMessages = typeof en;

export const CLIENT_MESSAGES: Readonly<Record<Locale, ClientMessages>> = {
  en,
  pt,
  es,
  it,
  ru,
  fr,
  ja,
  zh,
};
