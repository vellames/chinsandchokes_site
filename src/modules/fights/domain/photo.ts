import { z } from 'zod';
import type { FighterPhoto } from './fight';

const text = z.string().trim().min(1).max(200);

/** A picture of a fighter in public/fighters, with the credit of the openly licensed photo it comes from. */
export const photoSchema = z.object({
  url: z.string().regex(/^\/fighters\/[a-z0-9-]+\.webp$/),
  author: text,
  license: text,
  licenseUrl: z.url({ protocol: /^https?$/ }).nullable(),
  sourceUrl: z.url({ protocol: /^https$/ }),
});

export type PhotoImport = z.infer<typeof photoSchema>;

/** The columns a picture is stored in. */
interface PhotoRow {
  readonly photoUrl: string | null;
  readonly photoAuthor: string | null;
  readonly photoLicense: string | null;
  readonly photoLicenseUrl: string | null;
  readonly photoSourceUrl: string | null;
}

/** The picture of a stored fighter; null when there is none, or when it has no complete credit. */
export function photoOf(row: PhotoRow): FighterPhoto | null {
  const {
    photoUrl: url,
    photoAuthor: author,
    photoLicense: license,
    photoSourceUrl: sourceUrl,
  } = row;
  return url && author && license && sourceUrl
    ? { url, author, license, licenseUrl: row.photoLicenseUrl, sourceUrl }
    : null;
}
