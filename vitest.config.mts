import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@': path('./src'),
      // The real package throws outside a React Server build; in tests it has nothing to guard.
      'server-only': path('./test/stubs/server-only.ts'),
    },
  },
  test: {
    env: { TZ: 'UTC' },
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/generated/**',
        'src/**/*.spec.{ts,tsx}',
        'src/conventions/**',
        // Doubles, fixtures and seeds for the specs themselves.
        'src/**/testing/**',
        // Prisma adapters: covered by the integration tests, against a real Postgres.
        'src/modules/*/infra/**',
        'src/infra/database/db.ts',
        // Types and interfaces only.
        'src/**/ports/**',
        'src/application/use-case.ts',
      ],
      reporter: ['text-summary', 'json-summary'],
      thresholds: { statements: 90, branches: 90, functions: 90, lines: 90 },
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['src/**/*.spec.ts'],
          // Adapters against a real database run apart: `npm run test:integration`.
          exclude: ['src/**/*.integration.spec.ts'],
          environment: 'node',
        },
      },
      {
        extends: true,
        test: {
          name: 'ui',
          include: ['src/**/*.spec.tsx'],
          environment: 'jsdom',
          setupFiles: ['./test/setup-ui.ts'],
        },
      },
    ],
  },
});
