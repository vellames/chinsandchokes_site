import { NameCard } from "./name-card";

/** The fighter's card in a small size, to put right before the name in a list. */
export function FighterThumb({ shortName, className = "w-10" }: { shortName: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`block aspect-[4/5] shrink-0 overflow-hidden ${className}`}>
      <NameCard name={shortName} />
    </span>
  );
}

/** Both fighters of a fight, side by side. */
export function FightThumbs({ fighters, className }: { fighters: readonly { readonly slug: string; readonly shortName: string }[]; className?: string }) {
  return (
    <span className="flex shrink-0 gap-1">
      {fighters.map(({ slug, shortName }) => (
        <FighterThumb key={slug} shortName={shortName} className={className} />
      ))}
    </span>
  );
}
