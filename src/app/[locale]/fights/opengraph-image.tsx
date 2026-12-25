import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Every UFC fight, round by round';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'The official cards and our AI judge', title: alt });
}
