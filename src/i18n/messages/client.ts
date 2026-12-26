import type { Locale } from '@/core/locale';
import { client as en } from './en/client';
import { client as es } from './es/client';
import { client as fr } from './fr/client';
import { client as it } from './it/client';
import { client as ja } from './ja/client';
import { client as pt } from './pt/client';
import { client as ru } from './ru/client';
import { client as zh } from './zh/client';
import { client as de } from './de/client';
import { client as nl } from './nl/client';
import { client as sv } from './sv/client';
import { client as id } from './id/client';
import { client as ko } from './ko/client';
import { client as cs } from './cs/client';
import { client as pl } from './pl/client';
import { client as tr } from './tr/client';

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
  de,
  nl,
  sv,
  id,
  ko,
  cs,
  pl,
  tr,
};
