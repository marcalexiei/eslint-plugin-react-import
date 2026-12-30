import path from 'node:path';

import configBase, { disableMaxStatementsConfig } from '@marcalexiei/eslint-config/base';
import configTS from '@marcalexiei/eslint-config/typescript';
import configVitest from '@marcalexiei/eslint-config/vitest';
import { defineConfig, globalIgnores, includeIgnoreFile } from 'eslint/config';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import pluginEslintPlugin from 'eslint-plugin-eslint-plugin';
import pluginEslintNode from 'eslint-plugin-n';

export default defineConfig(
  includeIgnoreFile([path.resolve('.gitignore')]),
  globalIgnores(['tests/fixtures/**']),
  {
    ...configBase,
    rules: {
      ...configBase.rules,
      'no-continue': 'off',
      // `import.meta.dirname` is still experimental on Node 20
      'unicorn/prefer-import-meta-properties': 'off',
      // a fixer's guard clauses read better as commented `if` conditions
      'unicorn/prefer-ternary': ['error', 'only-single-line'],
    },
  },
  disableMaxStatementsConfig,
  {
    ...configTS,
    rules: {
      ...configTS.rules,
      '@typescript-eslint/naming-convention': [
        ...configTS.rules['@typescript-eslint/naming-convention'],
        // for rules listeners
        {
          selector: ['objectLiteralProperty', 'objectLiteralMethod'],
          format: ['camelCase', 'PascalCase'],
        },
        {
          selector: ['objectLiteralProperty', 'objectLiteralMethod'],
          modifiers: ['requiresQuotes'],
          format: null,
        },
      ],
    },
  },
  {
    ...configVitest,
    rules: {
      ...configVitest.rules,
      'vitest/require-hook': ['error', { allowedFunctionCalls: ['ruleTester.run'] }],
      'vitest/max-nested-describe': ['error', { max: 3 }],
    },
  },
  pluginEslintPlugin.configs.recommended,
  {
    files: ['src/**/*.ts'],
    ignores: ['**/*.spec.ts'],
    rules: {
      // estree types `loc` as optional, but ESLint always sets it
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },
  {
    files: ['src/index.ts'],
    rules: {
      // zshy only emits `module.exports =` for a plain `export default`
      'unicorn/prefer-export-from': 'off',
    },
  },
  {
    ...pluginEslintNode.configs['flat/recommended-module'],
    rules: {
      ...pluginEslintNode.configs['flat/recommended-module'].rules,
      'n/no-missing-import': 'off', // import plugin already handles this
    },
  },
  {
    files: ['tests-setup/**/*.ts'],
    rules: {
      'import-x/no-extraneous-dependencies': ['error', { devDependencies: true }],
    },
  },
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
    settings: {
      'import-x/resolver-next': [createTypeScriptImportResolver()],
    },
  },
);
