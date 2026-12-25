import { getFighter } from '@/modules/fights';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';
import { site } from '@/lib/site';

export const alt = 'Who fights the most like a fighter';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const fighter = await getFighter((await params).slug);
  if (!fighter) return shareImage({ kicker: site.tagline, title: site.name });
  return shareImage({
    kicker: 'Habits in the cage, side by side',
    title: `Who fights like ${fighter.name}?`,
  });
}
