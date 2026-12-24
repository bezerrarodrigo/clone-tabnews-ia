import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import vitest from '@vitest/eslint-plugin';
import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: [
      'tests/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
      '**/*.{test,spec}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
    ],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      'vitest/no-restricted-vi-methods': [
        'error',
        {
          mock: null,
          doMock: null,
          importMock: null,
          fn: null,
          mockObject: null,
          spyOn: null,
        },
      ],
    },
  },
  prettier,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);

export default eslintConfig;
