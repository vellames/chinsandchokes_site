import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Every UFC fighter';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Records, stats and our Elo', title: alt });
}
