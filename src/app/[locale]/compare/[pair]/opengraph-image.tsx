import { DEFAULT_LOCALE } from '@/core/locale';
import { getFighter, matchups } from '@/modules/fights';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';
import { site } from '@/lib/site';

export const alt = 'Who our Elo favors';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ pair: string }> }) {
  const slugs = matchups.parsePair((await params).pair);
  const [a, b] = slugs ? await Promise.all(slugs.map(getFighter)) : [];
  if (!a || !b) return shareImage({ kicker: site.tagline, title: site.name });
  const { chance } = matchups.matchup(a, b, DEFAULT_LOCALE);
  return shareImage({
    kicker: chance ? 'Who our Elo favors' : 'Side by side',
    title: `${a.name} vs. ${b.name}`,
    split: chance ?? undefined,
  });
}
