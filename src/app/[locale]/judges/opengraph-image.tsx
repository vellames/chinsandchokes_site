import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'UFC judges by the numbers';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Who agrees with whom', title: alt });
}
