import js from '@eslint/js';
import globals from 'globals';
import tsEslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import stylistic from '@stylistic/eslint-plugin';
import angularTemplateParser from '@angular-eslint/template-parser';
import angularTemplatePlugin from '@angular-eslint/eslint-plugin-template';
import angularEslintPlugin from '@angular-eslint/eslint-plugin';
import angularEslint from 'angular-eslint';
import { Plugin } from '@eslint/core';

export default defineConfig([
  globalIgnores([
    '**/dist/**',
    '**/e.spec.ts',
    '**/material-symbols.ts',
    'eslint.config.mjs',
    '**/scripts/**',
    '**/node_modules/**',
    '.angular/*',
    '**/coverage/**',
    '**/build/**',
    '**/out/**',
    '**/lib/**',
    '**/.cache/**',
    '**/.next/**',
    '**/.nuxt/**',
    '**/.storybook/**'
  ]),
  {
    languageOptions: {
      sourceType: 'module',
      globals: globals.browser
    }
  },
  // Javascript
  {
    files: ['**/*.js'],
    plugins: { js },
    rules: {
      ...js.configs.recommended.rules
    }
  },
  // Typescript
  {
    files: ['**/*.ts'],
    plugins: {
      '@angular-eslint': angularEslintPlugin as any,
      '@typescript-eslint': tsEslint.plugin,
      '@stylistic': stylistic
    },
    languageOptions: {
      parser: tsEslint.parser,
      parserOptions: {
        project: [
          './tsconfig.json',
          './tsconfig.app.json',
          './tsconfig.spec.json'
        ]
      },
    },
    extends: [
      ...tsEslint.configs.strictTypeChecked,
      ...tsEslint.configs.stylisticTypeChecked,
      ...angularEslint.configs.tsRecommended,
      stylistic.configs.recommended
    ],
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        }
      ],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/comma-dangle': ['error', 'never'],
      '@typescript-eslint/no-extraneous-class': ['error',
        {
          allowEmpty: true
        }
      ],
      '@typescript-eslint/no-unsafe-assignment': 'off'
    }
  },
  // Html
  {
    files: ['**/*.html'],
    languageOptions: {
      parser: angularTemplateParser
    },
    plugins: {
      '@angular-eslint/template': angularTemplatePlugin as Record<string, Plugin>
    },
    extends: [
      ...angularEslint.configs.templateAll,
      ...angularEslint.configs.templateAccessibility
    ],
    rules: {
      '@angular-eslint/template/no-call-expression': [
        'error',
        {
          allowSuffix: '$'
        }
      ],
      "@angular-eslint/template/no-duplicate-attributes": [
        "error",
        {
          "allowStylePrecedenceDuplicates": true
        }
      ],
      '@angular-eslint/template/i18n': [
        'error',
        {
          checkAttributes: false,
          checkText: false
        }
      ]
    }
  }
]);
