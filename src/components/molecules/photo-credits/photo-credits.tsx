import type { FighterPhoto, FighterRef } from '@/modules/fights';
import { useT } from '@/i18n/server';

const LINK = 'underline underline-offset-2';

/** Author, license and source of the photo behind a drawing, as the Creative Commons licenses ask for. */
export function PhotoSource({ photo }: { photo: FighterPhoto }) {
  return (
    <>
      <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
        {photo.author}
      </a>
      ,{' '}
      {photo.licenseUrl ? (
        <a
          href={photo.licenseUrl}
          target="_blank"
          rel="license noopener noreferrer"
          className={LINK}
        >
          {photo.license}
        </a>
      ) : (
        photo.license
      )}
    </>
  );
}

/** The credit of every drawing shown on the page. */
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
  return (
    <p className={`text-sm leading-relaxed text-muted ${className}`}>
      {t.intro(shown.length)}{' '}
      {shown.map(({ name, photo }, i) => (
        <span key={name}>
          {i > 0 && ' · '}
          {name}: <PhotoSource photo={photo} />
        </span>
      ))}
    </p>
  );
}
