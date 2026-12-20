---
type: Architecture Decision Record
title: "Custom React Context and modular i18n files instead of react-i18next"
description: "Custom React Context with modular src/i18n/{pt,en}/ files handles localization instead of react-i18next."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:15:00-04:00 }
status: stable
---
# Custom React Context and modular i18n files instead of react-i18next

This portfolio supports exactly two Locales (`pt` as default and `en`), without complex pluralization rules or lazy-loaded translation namespaces. We use a custom `LanguageProvider` (`src/context/LanguageProvider.jsx` + `src/context/languageContext.js`) backed by modular `src/i18n/{pt,en}/` files for UI Copy and `src/data/` for Content Data, persisting user selection in `localStorage`.

## Considered options

- **`react-i18next` + `i18next`**: industry standard for multi-team apps with interpolation, pluralization, and lazy loading, but unnecessary dependency and boilerplate for two static Locales.
- **Single monolithic `translations.js`**: fast to start, but does not scale cleanly as pages and sections grow.

## Consequences

- Zero extra i18n runtime dependencies and full editor autocomplete on `t.<section>.<key>`.
- Context and provider remain split across `.js` and `.jsx` files to preserve Vite Fast Refresh and `react/only-export-components`.
- Always defaults to `pt` on first visit unless a saved preference exists in `localStorage`.
