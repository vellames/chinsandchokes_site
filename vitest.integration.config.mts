import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

/** Adapters against a real Postgres (Testcontainers). Run with `npm run test:integration`. */
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    include: ['src/**/*.integration.spec.ts'],
    environment: 'node',
    env: { TZ: 'UTC' },
    globalSetup: ['./test/integration/global-setup.ts'],
    // One database for every file: run them one at a time, each starting from empty tables.
    fileParallelism: false,
    testTimeout: 30_000,
    hookTimeout: 120_000,
  },
});
