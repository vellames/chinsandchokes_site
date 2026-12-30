import { afterEach, describe, expect, it, vi } from 'vitest';
import robots from './robots';

describe('robots.txt', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  const disallowed = () => [robots().rules].flat().flatMap((rule) => rule.disallow ?? []);

  it('lets crawlers read every page but the API', () => {
    expect(robots().rules).toMatchObject({ userAgent: '*', allow: '/' });
    expect(disallowed()).toContain('/api/');
  });

  it.each(['/fights?', '/fighters?', '/fighters/*/similar?', '/compare?', '/compare/path?'])(
    'keeps crawlers out of the endless searches of %s, in every language',
    (search) => {
      expect(disallowed()).toEqual(expect.arrayContaining([search, `/*${search}`]));
    },
  );

  it('closes no page, only what comes after its question mark', () => {
    expect(disallowed().filter((path) => path !== '/api/' && !path.endsWith('?'))).toEqual([]);
  });

  it('points at the sitemap of the public address', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://www.chinsandchokes.com');

    expect(robots().sitemap).toBe('https://www.chinsandchokes.com/sitemap.xml');
  });
});
