import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { DailyGame } from '@/components/organisms/daily-game/daily-game';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { DailySkeleton } from '@/components/templates/poster-skeleton/poster-skeleton';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { dailyView } from '@/lib/daily-view';
import { paths } from '@/lib/site';
import { playDaily } from '@/modules/fights';
import { guessDaily } from './actions';

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getT()).daily.meta;
  return {
    title: t.title,
    description: t.description,
    alternates: await pageAlternates(paths.daily()),
  };
}

async function Today() {
  // The fighter depends on what day it is, so this part is never made ahead of time.
  await connection();
  const game = await playDaily({ day: null, guesses: [] });
  if (!game) {
    return (
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <EmptyState title={(await getT()).daily.empty} />
      </div>
    );
  }
  return (
    <DailyGame
      key={game.day}
      start={dailyView(game, await getLocale())}
      names={game.names}
      guess={guessDaily}
    />
  );
}

export default function DailyPage() {
  return (
    <Suspense fallback={<DailySkeleton />}>
      <Today />
    </Suspense>
  );
}
