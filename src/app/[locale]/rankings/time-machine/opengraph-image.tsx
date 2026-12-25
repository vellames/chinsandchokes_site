import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Our ranking on any day since 1993';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'UFC ranking time machine', title: alt });
}
