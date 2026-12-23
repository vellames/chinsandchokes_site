import { afterEach, describe, expect, it, vi } from 'vitest';
import robots from './robots';

describe('robots.txt', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('lets crawlers read everything but the API', () => {
    expect(robots().rules).toEqual({ userAgent: '*', allow: '/', disallow: '/api/' });
  });

  it('points at the sitemap of the public address', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://www.chinsandchokes.com');

    expect(robots().sitemap).toBe('https://www.chinsandchokes.com/sitemap.xml');
  });
});
