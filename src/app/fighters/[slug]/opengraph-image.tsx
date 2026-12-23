import { getFighter, matchups } from '@/modules/fights';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';
import { site } from '@/lib/site';

export const alt = 'Fighter name and Elo';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const fighter = await getFighter((await params).slug);
  if (!fighter) return shareImage({ kicker: site.tagline, title: site.name });
  const elo = matchups.currentElo(fighter);
  const { rating } = fighter;
  return shareImage({
    kicker: rating?.divisionRank
      ? `No. ${rating.divisionRank} at ${rating.division}, our ranking`
      : (matchups.divisionNow(fighter) ?? 'Fighter'),
    title: fighter.name,
    number: elo
      ? { value: String(elo), label: rating?.active ? 'our Elo' : 'Elo at the last fight' }
      : undefined,
  });
}
