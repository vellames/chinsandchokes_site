import type { Locale } from '@/core/locale';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { ja } from './ja';
import { pt } from './pt';
import { ru } from './ru';
import { zh } from './zh';

/** Every word of the pages and server components, by namespace. English is the model the others fill in. */
export type Messages = typeof en;

export const MESSAGES: Readonly<Record<Locale, Messages>> = { en, pt, es, it, ru, fr, ja, zh };
