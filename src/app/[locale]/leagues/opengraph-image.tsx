import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Beyond the UFC';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'PFL, KSW, Oktagon and Rizin', title: alt });
}
