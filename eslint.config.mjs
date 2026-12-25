import comments from '@eslint-community/eslint-plugin-eslint-comments/configs';
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier';
import jsxA11y from 'eslint-plugin-jsx-a11y';

const FRAMEWORKS = [
  'next',
  'next/*',
  'react',
  'react-dom',
  'react-dom/*',
  'server-only',
  'pg',
  '@prisma/*',
  '**/generated/**',
];
const NOT_SPECS = ['**/*.spec.ts', '**/*.spec.tsx'];
const noImports = (...patterns) => ({
  'no-restricted-imports': ['error', { patterns }],
});

/**
 * Clean Architecture boundaries (dependencies point inwards):
 *   app / components -> modules/<feature>/index.ts -> infra -> application (use cases + ports) -> domain -> core
 *
 * Ports (repositories, importers, the clock) are owned by the application layer, so the domain
 * cannot see them. Zod is allowed in the domain: it describes the shape of data typed by hand.
 */
const layers = [
  {
    files: ['src/core/**/*.ts', 'src/modules/*/domain/**/*.ts'],
    ignores: NOT_SPECS,
    rules: noImports(
      {
        group: [
          '**/application/**',
          '**/infra/**',
          '@/app/**',
          '@/components/**',
          '@/lib/**',
          '@/i18n/**',
        ],
        message: 'Domain/core must not depend on outer layers (ports live in application).',
      },
      { group: FRAMEWORKS, message: 'Domain/core must stay framework-free.' },
    ),
  },
  {
    files: ['src/application/**/*.ts', 'src/modules/*/application/**/*.ts'],
    ignores: NOT_SPECS,
    rules: noImports(
      {
        group: ['**/infra/**', '@/app/**', '@/components/**', '@/lib/**', '@/i18n/**'],
        message: 'Application must depend on its ports, not on adapters.',
      },
      { group: FRAMEWORKS, message: 'Application must stay framework-free.' },
    ),
  },
  {
    files: ['src/modules/*/infra/**/*.ts'],
    ignores: NOT_SPECS,
    rules: noImports({
      group: ['@/modules/*/infra/**', '@/app/**', '@/components/**'],
      message: "An adapter never imports another module's adapters, a route or a component.",
    }),
  },
  {
    files: ['src/app/**/*.{ts,tsx}', 'src/components/**/*.{ts,tsx}', 'src/lib/**/*.{ts,tsx}'],
    // A spec may take fixtures from a module's testing/ folder.
    ignores: NOT_SPECS,
    rules: noImports(
      {
        group: ['@/modules/*/*/**', '@/modules/*/*'],
        message: "Use the module's index.ts: routes and components never reach into its layers.",
      },
      {
        group: ['@prisma/*', 'pg', '**/generated/**', '@/infra/database/**'],
        message: 'Routes and components never talk to the database: call a module.',
      },
      {
        group: ['next/link', 'next/form'],
        message: 'Use atoms/link and atoms/form: they keep the reader in the language of the page.',
      },
    ),
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/infra/config/**'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: "MemberExpression[object.name='process'][property.name='env']",
          message: 'Read the environment only in src/infra/config (validated with Zod).',
        },
      ],
    },
  },
];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  comments.recommended,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    'next-env.d.ts',
    'src/generated/**',
  ]),
  {
    linterOptions: {
      // A disable comment that no longer suppresses anything is dead weight: fail on it.
      reportUnusedDisableDirectives: 'error',
    },
  },
  {
    rules: {
      // eslint-config-next registers jsx-a11y with a handful of rules; we want the whole set.
      ...jsxA11y.flatConfigs.recommended.rules,
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
      // `any` is an anti-pattern: prefer `unknown` + narrowing, generics or proper types.
      '@typescript-eslint/no-explicit-any': 'error',
      // The only way to break a rule is a scoped disable WITH a reason:
      //   // eslint-disable-next-line <rule> -- <why>
      '@eslint-community/eslint-comments/require-description': ['error', { ignore: [] }],
      '@eslint-community/eslint-comments/no-unlimited-disable': 'error',
    },
  },
  ...layers,
  prettier,
]);

export default eslintConfig;
