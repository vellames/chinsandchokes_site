'use server';

import { z } from 'zod';
import { LOCALES } from '@/core/locale';
import { type DailyView, dailyView } from '@/lib/daily-view';
import { GUESSES, playDaily } from '@/modules/fights';

const MOST_LETTERS = 200;
const inputSchema = z.object({
  day: z.iso.date(),
  guesses: z.array(z.string().max(MOST_LETTERS)).max(GUESSES),
  locale: z.enum(LOCALES),
});

/** The game after these guesses. The browser keeps them and sends them all each time; nothing is stored here. */
export async function guessDaily(input: {
  day: string;
  guesses: readonly string[];
  locale: string;
}): Promise<DailyView | null> {
  const parsed = inputSchema.safeParse(input);
  if (!parsed.success) return null;
  const { day, guesses, locale } = parsed.data;
  const game = await playDaily({ day, guesses });
  return game && dailyView(game, locale);
}
