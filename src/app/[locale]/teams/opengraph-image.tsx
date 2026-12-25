import { getGroupTables } from '@/modules/fights';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'UFC rankings by team';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  const { today } = await getGroupTables('team');
  return shareImage({
    kicker: 'UFC rankings by team, today',
    title: 'The best UFC teams',
    rows: today.map(({ name, points }) => ({ name, value: `${points} pts` })),
  });
}
