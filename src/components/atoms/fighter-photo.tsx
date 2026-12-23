import Image from "next/image";
import type { FighterRef } from "@/modules/fights";
import { CARD_FLAG, Flag } from "./flag";
import { NameCard } from "./name-card";

/**
 * A 4:5 portrait, in color with the brand's light grade, or the name card while we have no photo
 * we may use. Show <PhotoCredits> on the same page.
 */
export function FighterPhoto({ fighter, sizes }: { fighter: FighterRef; sizes: string }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
      {fighter.photo ? (
        <Image
          src={fighter.photo.url}
          alt={fighter.name}
          fill
          sizes={sizes}
          className="object-cover brightness-[0.97] contrast-[1.06]"
        />
      ) : (
        <NameCard name={fighter.shortName} />
      )}
      <Flag country={fighter.country} className={CARD_FLAG} />
    </div>
  );
}
