import Image from 'next/image';
import type { FighterRef } from '@/modules/fights';
import { CARD_FLAG, Flag } from '@/components/atoms/flag/flag';
import { NameCard } from '@/components/atoms/name-card/name-card';

/**
 * The fighter's 4:5 card: our drawing, made from an openly licensed photo, or the name card while
 * there is no photo we may use. Show <PhotoCredits> on the same page.
 */
export function FighterPhoto({ fighter, sizes }: { fighter: FighterRef; sizes: string }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
      {fighter.photo ? (
        <Image
          src={fighter.photo.url}
          alt={`Drawing of ${fighter.name}`}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <NameCard name={fighter.shortName} />
      )}
      <Flag country={fighter.country} className={CARD_FLAG} />
    </div>
  );
}
