import Image from 'next/image';
import { flagUrl } from '@/lib/flags';

/**
 * The picture of a country's flag, with the words the caller gives it. Nothing when we don't know the country.
 * It reads no language by itself, so a client component can draw it too; a server component uses `Flag`.
 */
export function FlagImage({
  country,
  alt,
  className,
}: {
  country: string | null;
  alt: string;
  className: string;
}) {
  const url = flagUrl(country);
  if (!url) return null;
  return (
    <Image
      src={url}
      alt={alt}
      width={40}
      height={30}
      unoptimized
      className={`aspect-[4/3] h-auto object-cover ring-1 ring-black/40 ${className}`}
    />
  );
}
