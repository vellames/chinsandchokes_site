import { initials } from "@/lib/initials";

interface Named {
  readonly name: string;
  readonly shortName: string;
}

/** The fighter's initials in a small square, to put right before the name in a list. */
export function FighterThumb({ fighter, className = "" }: { fighter: Named; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-10 shrink-0 place-items-center rounded-lg bg-tile text-sm font-semibold text-bone ${className}`}
    >
      {initials(fighter)}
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
