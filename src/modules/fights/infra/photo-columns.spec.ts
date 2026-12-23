import { describe, expect, it } from 'vitest';
import { photoColumns } from './photo-columns';

describe('photoColumns', () => {
  it('leaves the stored photo alone when none was sent, and clears every column on null', () => {
    expect(photoColumns(undefined)).toEqual({});
    expect(photoColumns(null)).toEqual({
      photoUrl: null,
      photoAuthor: null,
      photoLicense: null,
      photoLicenseUrl: null,
      photoSourceUrl: null,
    });
  });
});
