import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const VARIABLES = [
  'DATABASE_URL',
  'POSTGRES_PRISMA_URL',
  'POSTGRES_URL',
  'DATABASE_CA_CERT',
  'DATABASE_POOL_MAX',
  'REVALIDATE_SECRET',
  'API_KEY_HASHES',
];

/** The module validates once and keeps the result, so every spec loads a fresh copy of it. */
async function serverEnv() {
  const env = await import('./env');
  return env.serverEnv();
}

describe('serverEnv', () => {
  beforeEach(() => {
    vi.resetModules();
    // `undefined` unsets: nothing of the machine's own environment leaks into the spec.
    for (const name of VARIABLES) vi.stubEnv(name, undefined);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('reads the database URL and leaves the optional settings unset', async () => {
    vi.stubEnv('DATABASE_URL', 'postgres://u:p@localhost:5432/dev');

    const env = await serverEnv();

    expect(env.databaseUrl).toBe('postgres://u:p@localhost:5432/dev');
    expect(env.REVALIDATE_SECRET).toBeUndefined();
    expect(env.API_KEY_HASHES).toBeUndefined();
    expect(env.DATABASE_POOL_MAX).toBeUndefined();
  });

  it('prefers DATABASE_URL, then the pooled URLs the Supabase integration sets', async () => {
    vi.stubEnv('POSTGRES_URL', 'postgres://u:p@pooler:6543/plain');

    await expect(serverEnv()).resolves.toMatchObject({
      databaseUrl: 'postgres://u:p@pooler:6543/plain',
    });

    vi.resetModules();
    vi.stubEnv('POSTGRES_PRISMA_URL', 'postgres://u:p@pooler:6543/prisma');

    await expect(serverEnv()).resolves.toMatchObject({
      databaseUrl: 'postgres://u:p@pooler:6543/prisma',
    });

    vi.resetModules();
    vi.stubEnv('DATABASE_URL', 'postgres://u:p@localhost:5432/dev');

    await expect(serverEnv()).resolves.toMatchObject({
      databaseUrl: 'postgres://u:p@localhost:5432/dev',
    });
  });

  it('reads the secrets, the certificate and the pool size as a number', async () => {
    vi.stubEnv('DATABASE_URL', 'postgres://u:p@localhost:5432/dev');
    vi.stubEnv('DATABASE_CA_CERT', '-----BEGIN CERTIFICATE-----');
    vi.stubEnv('DATABASE_POOL_MAX', '5');
    vi.stubEnv('REVALIDATE_SECRET', 'a-secret-of-16-chars-or-more');
    vi.stubEnv('API_KEY_HASHES', 'abc,def');

    await expect(serverEnv()).resolves.toMatchObject({
      DATABASE_CA_CERT: '-----BEGIN CERTIFICATE-----',
      DATABASE_POOL_MAX: 5,
      REVALIDATE_SECRET: 'a-secret-of-16-chars-or-more',
      API_KEY_HASHES: 'abc,def',
    });
  });

  it('validates once: a later change of the environment is not seen', async () => {
    vi.stubEnv('DATABASE_URL', 'postgres://u:p@localhost:5432/dev');
    const env = await import('./env');
    const first = env.serverEnv();

    vi.stubEnv('DATABASE_URL', 'postgres://u:p@localhost:5432/other');

    expect(env.serverEnv()).toBe(first);
  });

  it('refuses to start without a database URL, saying which variable to set', async () => {
    await expect(serverEnv()).rejects.toThrow(
      'Missing database URL: set DATABASE_URL (or connect Supabase on Vercel).',
    );
  });

  it.each([
    ['a database URL that is not a URL', 'DATABASE_URL', 'not a url'],
    ['a revalidate secret under 16 characters', 'REVALIDATE_SECRET', 'short'],
    ['a pool of more than 20 connections', 'DATABASE_POOL_MAX', '21'],
    ['a pool size that is not a whole number', 'DATABASE_POOL_MAX', '2.5'],
  ])('refuses %s, naming the variable', async (_case, name, value) => {
    vi.stubEnv('DATABASE_URL', 'postgres://u:p@localhost:5432/dev');
    vi.stubEnv(name, value);

    await expect(serverEnv()).rejects.toThrow(new RegExp(`Invalid environment:[^]*${name}`));
  });
});
