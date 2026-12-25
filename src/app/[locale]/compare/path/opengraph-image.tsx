import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Who beat someone who beat…';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'A path between any two UFC fighters', title: alt });
}
