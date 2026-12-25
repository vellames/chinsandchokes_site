import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = "Who's the fighter?";
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Fighter of the day, a new one every day', title: alt });
}
