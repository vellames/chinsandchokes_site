import { describe, expect, it } from 'vitest';
import { photoOf } from './photo';

const ROW = {
  photoUrl: '/fighters/ana-alves.webp',
  photoAuthor: 'Ann Author',
  photoLicense: 'CC BY 4.0',
  photoLicenseUrl: null,
  photoSourceUrl: 'https://example.org/photo',
};

describe('photoOf', () => {
  it('reads the picture with its credit', () => {
    expect(photoOf(ROW)).toEqual({
      url: '/fighters/ana-alves.webp',
      author: 'Ann Author',
      license: 'CC BY 4.0',
      licenseUrl: null,
      sourceUrl: 'https://example.org/photo',
    });
  });

  it.each(['photoUrl', 'photoAuthor', 'photoLicense', 'photoSourceUrl'])(
    'shows no picture without %s',
    (missing) => {
      expect(photoOf({ ...ROW, [missing]: null })).toBeNull();
    },
  );
});
