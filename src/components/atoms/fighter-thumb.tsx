import { initials } from "@/lib/initials";
import { Flag } from "./flag";

interface Named {
  readonly name: string;
  readonly shortName: string;
  readonly country: string | null;
}

/** The fighter's initials in a small square with the flag, to put right before the name in a list. */
export function FighterThumb({ fighter, className = "" }: { fighter: Named; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative grid size-10 shrink-0 place-items-center rounded-lg bg-tile text-sm font-semibold text-bone ${className}`}
    >
      {initials(fighter)}
      <Flag country={fighter.country} className="absolute -right-1 -bottom-1 w-4 rounded-[2px]" />
    </span>
  );
}

/** Both fighters of a fight, side by side. */
export function FightThumbs({ fighters }: { fighters: readonly (Named & { readonly slug: string })[] }) {
  return (
    <span className="flex shrink-0 gap-1">
      {fighters.map((fighter) => (
        <FighterThumb key={fighter.slug} fighter={fighter} />
      ))}
    </span>
  );
}
