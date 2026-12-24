import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@': path('./src'),
      // The real package throws outside a React Server build; in tests it has nothing to guard.
      'server-only': path('./test/stubs/server-only.ts'),
      // Only exists inside a Next build: in tests the language comes from src/testing/locale.ts.
      'next/root-params': path('./test/stubs/root-params.ts'),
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
        // Translations: tables of words, checked by the types (every language has every entry) and src/conventions.
        'src/i18n/messages/**',
        'src/modules/*/domain/words/**',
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
          setupFiles: ['./test/setup-locale.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'ui',
          include: ['src/**/*.spec.tsx'],
          environment: 'jsdom',
          setupFiles: ['./test/setup-ui.ts', './test/setup-locale.ts'],
        },
      },
    ],
  },
});
