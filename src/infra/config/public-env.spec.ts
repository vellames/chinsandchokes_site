import { describe, expect, it } from 'vitest';
import { parsePublicEnv } from './public-env';

describe('parsePublicEnv', () => {
  it('keeps the values that are set', () => {
    const sut = parsePublicEnv({
      NEXT_PUBLIC_SITE_URL: 'https://www.chinsandchokes.com',
      IMAGE_HOSTS: 'a.example.com',
    });

    expect(sut).toEqual({
      NEXT_PUBLIC_SITE_URL: 'https://www.chinsandchokes.com',
      IMAGE_HOSTS: 'a.example.com',
    });
  });

  it('reads a blank value as unset', () => {
    expect(parsePublicEnv({ NEXT_PUBLIC_SITE_URL: '', IMAGE_HOSTS: '' })).toEqual({});
  });

  it('refuses a site URL that is not a URL', () => {
    expect(() => parsePublicEnv({ NEXT_PUBLIC_SITE_URL: 'chinsandchokes.com' })).toThrow(
      /Invalid environment/,
    );
  });
});
