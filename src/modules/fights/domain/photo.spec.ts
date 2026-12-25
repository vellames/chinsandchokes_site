import { describe, expect, it } from 'vitest';
import { hasCredit, photoOf } from './photo';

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

  it('shows no picture without its address', () => {
    expect(photoOf({ ...ROW, photoUrl: null })).toBeNull();
  });

  it('shows a picture that has no credit', () => {
    const row = { ...ROW, photoAuthor: null, photoLicense: null, photoSourceUrl: null };

    expect(photoOf(row)).toEqual({
      url: '/fighters/ana-alves.webp',
      author: null,
      license: null,
      licenseUrl: null,
      sourceUrl: null,
    });
  });
});

describe('hasCredit', () => {
  const photo = { url: ROW.photoUrl, author: null, license: null, licenseUrl: null };

  it('is false for a picture that says nothing about its photo', () => {
    expect(hasCredit({ ...photo, sourceUrl: null })).toBe(false);
  });

  it('is true when the author, the license or the source is known', () => {
    expect(hasCredit({ ...photo, sourceUrl: null, author: 'Ann Author' })).toBe(true);
    expect(hasCredit({ ...photo, sourceUrl: null, license: 'CC BY 4.0' })).toBe(true);
    expect(hasCredit({ ...photo, sourceUrl: 'https://example.org/photo' })).toBe(true);
  });
});
