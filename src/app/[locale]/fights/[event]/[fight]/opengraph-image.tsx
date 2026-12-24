import { DEFAULT_LOCALE } from '@/core/locale';
import { getFight, rating, story } from '@/modules/fights';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';
import { site } from '@/lib/site';

export const alt = 'The fight, round by round';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image({
  params,
}: {
  params: Promise<{ event: string; fight: string }>;
}) {
  const { event, fight: slug } = await params;
  const found = await getFight(event, slug);
  if (!found) return shareImage({ kicker: site.tagline, title: site.name });
  const { fight } = found;
  const won = fight.winner && fight.elo?.sides[fight.winner];
  return shareImage({
    kicker: fight.event.name,
    title: fight.headline ?? story.headline(fight, DEFAULT_LOCALE),
    number:
      won && fight.winner
        ? {
            value: rating.signed(rating.difference(won)),
            label: `Elo for ${story.names(fight.fighters)[fight.winner]}`,
          }
        : undefined,
  });
}
