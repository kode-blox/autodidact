import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';
import eslintConfigPrettier from 'eslint-config-prettier/flat';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  globalIgnores([
    '.next/**',
    '.next-local/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    '.source/**',
    'dist/**',
    'docs/**',
  ]),
  eslintConfigPrettier,
  {
    rules: {
      'arrow-body-style': ['error', 'always'],
      curly: ['error', 'all'],
    },
  },
]);

export default eslintConfig;
