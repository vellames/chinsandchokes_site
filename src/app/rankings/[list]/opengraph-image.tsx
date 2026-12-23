import { getRankings } from '@/modules/fights';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';
import { site } from '@/lib/site';

export const alt = 'The top of our ranking';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ list: string }> }) {
  const { list } = await params;
  const rankings = await getRankings();
  const table = [...(rankings?.poundForPound ?? []), ...(rankings?.divisions ?? [])].find(
    (t) => t.slug === list,
  );
  if (!table) return shareImage({ kicker: site.tagline, title: site.name });
  return shareImage({
    kicker: 'Our UFC ranking, by Elo',
    title: table.name,
    rows: table.fighters
      .slice(0, 5)
      .map(({ fighter, elo }) => ({ name: fighter.name, value: String(elo) })),
  });
}
