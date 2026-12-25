import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'How our AI judge scores a round';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'The method, in plain words', title: alt });
}
