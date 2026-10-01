import nextVitals from 'eslint-config-next/core-web-vitals';
import tailwindcss from 'eslint-plugin-tailwindcss';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig([
  globalIgnores(['node_modules/**', '.next/**', 'dist/**', 'out/**']),

  nextVitals,

  {
    files: ['**/*.{js,cjs,mjs}'],
    languageOptions: {
      globals: { ...globals.node },
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: {
        project: ['./tsconfig.eslint.json'],
        tsconfigRootDir: __dirname,
      },
    },
    plugins: { tailwindcss },
    rules: {
      'no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^[A-Z_]+$' },
      ],

      semi: ['error', 'always'],
      quotes: ['error', 'single'],
      'react/prop-types': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/jsx-no-undef': 'error',

      'tailwindcss/no-custom-classname': 'off',
      'tailwindcss/classnames-order': 'off',

      'react/self-closing-comp': ['error', { component: true, html: true }],
    },
  },
]);
