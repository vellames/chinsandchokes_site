import type { PhotoImport } from "../domain/photo";

/** The photo as columns: nothing to write when it wasn't sent, so the one already stored stays; null removes it. */
export function photoColumns(photo: PhotoImport | null | undefined) {
  if (photo === undefined) return {};
  return {
    photoUrl: photo?.url ?? null,
    photoAuthor: photo?.author ?? null,
    photoLicense: photo?.license ?? null,
    photoLicenseUrl: photo?.licenseUrl ?? null,
    photoSourceUrl: photo?.sourceUrl ?? null,
  };
}
