import { getLeagues } from '@/modules/leagues';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';
import { site } from '@/lib/site';

export const alt = 'Our ranking of a promotion outside the UFC';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ league: string }> }) {
  const { league: slug } = await params;
  const league = (await getLeagues()).find((l) => l.slug === slug);
  if (!league) return shareImage({ kicker: site.tagline, title: site.name });
  return shareImage({
    kicker: 'Our own rankings, only from results',
    title: `The best of ${league.shortName}`,
  });
}
