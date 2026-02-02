import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import react from 'eslint-plugin-react'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  {
    ignores: ['dist'],
  },
  {
    files: ['**/*.{js,jsx}'],
    plugins: {
      react: react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    extends: [
      js.configs.recommended,              // no-undef, no-unused-vars
      react.configs.recommended,           // recommended React rules
      reactHooks.configs.flat.recommended, // react hooks rules
      reactRefresh.configs.vite,           // Vite + React Refresh rules
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      // catch undefined variables
      'no-undef': 'error',

      // catch unused variables but allow React components used in JSX
      'no-unused-vars': [
        'error',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: true,
          varsIgnorePattern: '^React$', // ignore React import if using new JSX transform
        },
      ],

      // React specific rules
      'react/react-in-jsx-scope': 'off', // not needed with new JSX transform
      'react/prop-types': 'off',         // optional if using TS or not using prop-types
    },
  },
])
