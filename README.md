# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## Bilingual Setup (Persian/English)

This project supports bilingual UI with:

- Language-prefixed routes: `/fa/...` and `/en/...`
- `react-i18next` for translations
- Dynamic direction: `fa -> rtl`, `en -> ltr`
- Language switcher in header that keeps the current page path

### 1) Core i18n files

- `src/i18n/config.ts`: supported languages, default language, helpers for path building and direction.
- `src/i18n/i18n.ts`: i18next initialization and resource registration.
- `src/i18n/hooks.ts`: hooks for current language and localized paths.
- `src/locales/fa/common.json`: Persian translations.
- `src/locales/en/common.json`: English translations.

### 2) Route strategy

Routes are nested under `/:lang/*` in `src/App.tsx`.

- `/` redirects to preferred language (localStorage/browser fallback).
- Invalid language prefixes redirect to `/fa`.
- Both main pages and auth pages are localized via prefix.

### 3) Theme and direction sync

Direction is language-driven:

- In `src/App.tsx`, current `lang` sets:
  - `i18n.changeLanguage(lang)`
  - `document.documentElement.lang`
  - `document.documentElement.dir`
- `src/theme/theme.ts` exports `createAppTheme(direction)` for RTL/LTR runtime theme creation.

### 4) Language switch behavior

In `src/components/layout/Header.tsx`:

- Toggle between `fa` and `en`.
- Preserve current route path by swapping only the language prefix.
- Example: `/fa/contact` -> `/en/contact`.

### 5) How to add new text

1. Add a stable key in both locale files:
   - `src/locales/fa/common.json`
   - `src/locales/en/common.json`
2. Use the key in components with `useTranslation()`:

```tsx
const { t } = useTranslation();
return <span>{t("some.namespace.key")}</span>;
```

### 6) Translation key conventions

- Use domain-based keys: `nav.*`, `home.*`, `auth.*`, `faq.*`, `contact.*`.
- Keep keys stable after release.
- Use placeholders for dynamic values:

```json
{
  "welcome.user": "Welcome, {{name}}"
}
```

### 7) Adding a new language

1. Create `src/locales/<lang>/common.json`.
2. Add language code to `supportedLanguages` in `src/i18n/config.ts`.
3. Register resources in `src/i18n/i18n.ts`.
4. Define direction mapping in `getDirection()`.

### 8) Quick verification checklist

- Open `/fa` and `/en` directly.
- Switch language on each page and confirm path is preserved.
- Confirm `fa` is RTL and `en` is LTR.
- Confirm no visible hardcoded strings remain in components.
