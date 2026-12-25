import { getRankings } from '@/modules/fights';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'The best fighters in the UFC, by our Elo';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  const [best] = (await getRankings())?.poundForPound ?? [];
  return shareImage({
    kicker: 'Our UFC rankings, by Elo',
    title: "Who's the best in the UFC?",
    rows: best?.fighters.map(({ fighter, elo }) => ({ name: fighter.name, value: String(elo) })),
  });
}
