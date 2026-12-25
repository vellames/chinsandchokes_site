import { getRecords } from '@/modules/fights';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'The highest Elo ever reached in the UFC';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  const { peaks } = await getRecords();
  return shareImage({
    kicker: 'UFC records, by our Elo',
    title: 'The highest Elo ever',
    rows: peaks.map(({ fighter, elo }) => ({ name: fighter.name, value: String(elo) })),
  });
}
