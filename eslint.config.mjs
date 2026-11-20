import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript', 'prettier'),
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      'react/forbid-dom-props': ['error', { forbid: ['style'] }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  {
    // next/og (Satori) only understands inline styles.
    files: ['app/opengraph-image.tsx'],
    rules: { 'react/forbid-dom-props': 'off' },
  },
  {
    ignores: ['node_modules/**', '.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
  },
];

export default eslintConfig;
