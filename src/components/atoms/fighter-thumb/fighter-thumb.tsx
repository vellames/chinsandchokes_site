import Image from 'next/image';
import type { FighterRef } from '@/modules/fights';
import { initials } from '@/lib/initials';
import { FlagImage } from '@/components/atoms/flag-image/flag-image';

type Named = Omit<FighterRef, 'slug'>;

/**
 * The fighter's face, or the initials while there is no picture, in a small square with the flag, to put right before the
 * name in a list. It is decoration (hidden from a screen reader) and has no words, so a client component can use it.
 */
export function FighterThumb({ fighter, className = '' }: { fighter: Named; className?: string }) {
  return (
    <span aria-hidden="true" className={`thumb ${className}`.trimEnd()}>
      {fighter.photo ? (
        <Image
          src={fighter.photo.url}
          alt=""
          fill
          sizes="48px"
          className="object-cover object-[50%_35%]"
        />
      ) : (
        initials(fighter)
      )}
      <FlagImage country={fighter.country} alt="" className="thumb-flag" />
    </span>
  );
}

/** Both fighters of a fight, side by side. */
export function FightThumbs({
  fighters,
}: {
  fighters: readonly (Named & { readonly slug: string })[];
}) {
  return (
    <span className="flex shrink-0 gap-1">
      {fighters.map((fighter) => (
        <FighterThumb key={fighter.slug} fighter={fighter} />
      ))}
    </span>
  );
}
