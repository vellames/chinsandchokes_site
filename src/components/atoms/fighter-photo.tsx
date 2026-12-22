import Image from "next/image";
import type { FighterRef } from "@/modules/fights";

/**
 * A 4:5 portrait, in color with the brand's light grade, or a neutral silhouette while we have no
 * photo we may use. Show <PhotoCredits> on the same page.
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
        <svg aria-hidden viewBox="0 0 80 100" className="h-full w-full fill-line">
          <ellipse cx="40" cy="41" rx="13.5" ry="17" />
          <path d="M31 52h18v13c3 4 23 6 28 17 2 5 3 11 3 18H0c0-7 1-13 3-18 5-11 25-13 28-17z" />
        </svg>
      )}
    </div>
  );
}
