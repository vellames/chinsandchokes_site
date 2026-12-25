import { type FighterPhoto, type FighterRef, hasCredit } from '@/modules/fights';
import { useT } from '@/i18n/server';

const LINK = 'underline underline-offset-2';

/** What we know of the photo behind a drawing: its author (or its site), linked to it, and its license. */
export function PhotoSource({ photo }: { photo: FighterPhoto }) {
  const { author, license, licenseUrl, sourceUrl } = photo;
  const name = author ?? (sourceUrl && new URL(sourceUrl).hostname);
  return (
    <>
      {sourceUrl ? (
        <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
          {name}
        </a>
      ) : (
        name
      )}
      {name && license && ', '}
      {license && licenseUrl ? (
        <a href={licenseUrl} target="_blank" rel="license noopener noreferrer" className={LINK}>
          {license}
        </a>
      ) : (
        license
      )}
    </>
  );
}

/** How the drawings on the page were made, with the credit of every photo that has one. */
export function PhotoCredits({
  fighters,
  className = '',
}: {
  fighters: readonly FighterRef[];
  className?: string;
}) {
  const t = useT().parts.photoCredits;
  const shown = fighters.flatMap((f) => (f.photo ? [{ name: f.name, photo: f.photo }] : []));
  if (shown.length === 0) return null;
  const credited = shown.filter(({ photo }) => hasCredit(photo));
  return (
    <p className={`text-sm leading-relaxed text-muted ${className}`}>
      {t.intro(shown.length)}{' '}
      {credited.map(({ name, photo }, i) => (
        <span key={name}>
          {i > 0 && ' · '}
          {name}: <PhotoSource photo={photo} />
        </span>
      ))}
    </p>
  );
}
