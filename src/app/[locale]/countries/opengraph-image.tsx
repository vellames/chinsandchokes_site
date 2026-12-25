import { getGroupTables } from '@/modules/fights';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'UFC rankings by country';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  const { today } = await getGroupTables('country');
  return shareImage({
    kicker: 'UFC rankings by country, today',
    title: 'The best UFC countries',
    rows: today.map(({ name, points }) => ({ name, value: `${points} pts` })),
  });
}
