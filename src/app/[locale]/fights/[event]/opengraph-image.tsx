import { getFightEvent } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';
import { site } from '@/lib/site';

export const alt = 'Every fight of an event, round by round';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ event: string }> }) {
  const found = await getFightEvent((await params).event);
  if (!found) return shareImage({ kicker: site.tagline, title: site.name });
  return shareImage({
    kicker: `${formatDay(found.event.date, 'en')}, round by round`,
    title: found.event.name,
  });
}
