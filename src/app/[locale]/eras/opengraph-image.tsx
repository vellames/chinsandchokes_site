import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Who ruled each division?';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Our No. 1, year by year', title: alt });
}
