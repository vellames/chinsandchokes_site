import { z } from 'zod';
import type { FighterPhoto } from './fight';

const text = z.string().trim().min(1).max(200);

/** A picture of a fighter in public/fighters, with the credit of the photo it comes from when there is one. */
export const photoSchema = z.object({
  url: z.string().regex(/^\/fighters\/[a-z0-9-]+\.webp$/),
  author: text.nullish(),
  license: text.nullish(),
  licenseUrl: z.url({ protocol: /^https?$/ }).nullish(),
  sourceUrl: z.url({ protocol: /^https$/ }).nullish(),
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

/** The picture of a stored fighter; null when there is none. */
export function photoOf(row: PhotoRow): FighterPhoto | null {
  return row.photoUrl
    ? {
        url: row.photoUrl,
        author: row.photoAuthor,
        license: row.photoLicense,
        licenseUrl: row.photoLicenseUrl,
        sourceUrl: row.photoSourceUrl,
      }
    : null;
}

/** Whether anything is known about the photo a drawing was made from. */
export const hasCredit = ({ author, license, sourceUrl }: FighterPhoto): boolean =>
  Boolean(author ?? license ?? sourceUrl);
