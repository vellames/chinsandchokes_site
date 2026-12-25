import { getNumbers } from '@/modules/fights';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'How UFC fights end, and our Elo checked';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  const { same, total } = (await getNumbers()).elo.favorites;
  return shareImage({
    kicker: 'How fights end, and our Elo checked',
    title: 'The UFC in numbers',
    number:
      total > 0
        ? { value: `${Math.round((100 * same) / total)}%`, label: 'of our Elo favorites won' }
        : undefined,
  });
}
