import Image from 'next/image';
import type { FighterRef } from '@/modules/fights';
import { useT } from '@/i18n/server';
import { CARD_FLAG, Flag } from '@/components/atoms/flag/flag';
import { NameCard } from '@/components/atoms/name-card/name-card';

/**
 * The fighter's 4:5 card: our drawing, made from an openly licensed photo, or the name card while
 * there is no photo we may use. Show <PhotoCredits> on the same page.
 */
export function FighterPhoto({
  fighter,
  sizes,
  eager = false,
}: {
  fighter: FighterRef;
  sizes: string;
  /** At the top of a page: don't wait for it to come near the screen. */
  eager?: boolean;
}) {
  const t = useT().parts.fighterPhoto;
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
      {fighter.photo ? (
        <Image
          src={fighter.photo.url}
          alt={t.alt(fighter.name)}
          fill
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          className="object-cover"
        />
      ) : (
        <NameCard name={fighter.shortName} />
      )}
      <Flag country={fighter.country} className={CARD_FLAG} />
    </div>
  );
}
