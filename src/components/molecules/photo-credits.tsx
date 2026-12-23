import type { FighterRef } from "@/modules/fights";

/** Author, license and source of every photo shown, as the Creative Commons licenses ask for. */
export function PhotoCredits({ fighters, className = "" }: { fighters: readonly FighterRef[]; className?: string }) {
  const shown = fighters.flatMap((f) => (f.photo ? [{ name: f.name, photo: f.photo }] : []));
  if (shown.length === 0) return null;
  const link = "underline underline-offset-2 hover:underline";
  return (
    <p className={`text-sm leading-relaxed text-muted ${className}`}>
      {shown.map(({ name, photo }, i) => (
        <span key={name}>
          {i > 0 && " · "}
          {name}:{" "}
          <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className={link}>
            {photo.author}
          </a>
          ,{" "}
          {photo.licenseUrl ? (
            <a href={photo.licenseUrl} target="_blank" rel="license noopener noreferrer" className={link}>
              {photo.license}
            </a>
          ) : (
            photo.license
          )}
          , cropped
        </span>
      ))}
    </p>
  );
}
