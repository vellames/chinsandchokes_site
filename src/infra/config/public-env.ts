import { z } from 'zod';

/**
 * Settings that are not secret and are read while the site is built as well as while it runs
 * (next.config.ts imports this file, so it must not be `server-only`).
 */
const schema = z.object({
  /** Public origin for canonical URLs, the sitemap, the feed and Open Graph. */
  NEXT_PUBLIC_SITE_URL: z.url().optional(),
  /** Set by Vercel: the production host, without the protocol. */
  VERCEL_PROJECT_PRODUCTION_URL: z.string().min(1).optional(),
  /** Extra hosts for next/image, comma-separated. */
  IMAGE_HOSTS: z.string().optional(),
});

export type PublicEnv = z.infer<typeof schema>;

/** Empty values count as unset, the way a blank line in `.env` is meant. */
export function parsePublicEnv(source: Record<string, string | undefined>): PublicEnv {
  const set = Object.fromEntries(Object.entries(source).filter(([, value]) => value !== ''));
  const parsed = schema.safeParse(set);
  if (!parsed.success) {
    throw new Error(`Invalid environment: ${z.prettifyError(parsed.error)}`);
  }
  return parsed.data;
}

/** Read on every call: the values are cheap to check, and tests change them. */
export function publicEnv(): PublicEnv {
  return parsePublicEnv({
    NEXT_PUBLIC_SITE_URL: process.env['NEXT_PUBLIC_SITE_URL'],
    VERCEL_PROJECT_PRODUCTION_URL: process.env['VERCEL_PROJECT_PRODUCTION_URL'],
    IMAGE_HOSTS: process.env['IMAGE_HOSTS'],
  });
}
