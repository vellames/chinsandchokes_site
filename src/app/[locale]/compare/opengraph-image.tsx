import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Compare two UFC fighters';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Who our Elo favors, side by side', title: alt });
}
