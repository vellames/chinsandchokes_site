import Image from 'next/image';
import { flagUrl } from '@/lib/flags';

/** The country's flag. Nothing when we don't know the country. */
export function Flag({ country, className }: { country: string | null; className: string }) {
  const url = flagUrl(country);
  if (!url) return null;
  return (
    <Image
      src={url}
      alt={country ?? ''}
      width={40}
      height={30}
      unoptimized
      className={`aspect-[4/3] h-auto object-cover ring-1 ring-black/40 ${className}`}
    />
  );
}

/** Its place on the big card, with or without a photo: the bottom right corner. The parent must be `relative`. */
export const CARD_FLAG = 'absolute right-[6%] bottom-[5%] w-[22%] rounded-[3px]';
