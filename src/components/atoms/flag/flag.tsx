import { useLocale } from '@/i18n/server';
import { countryName } from '@/lib/flags';
import { FlagImage } from '@/components/atoms/flag-image/flag-image';

/** The country's flag, named in the reader's language. Nothing when we don't know the country. */
export function Flag({ country, className }: { country: string | null; className: string }) {
  const locale = useLocale();
  return (
    <FlagImage
      country={country}
      alt={country === null ? '' : countryName(country, locale)}
      className={className}
    />
  );
}

/** Its place on the big card, with or without a photo: the bottom right corner. The parent must be `relative`. */
export const CARD_FLAG = 'absolute right-[6%] bottom-[5%] w-[22%] rounded-[3px]';
