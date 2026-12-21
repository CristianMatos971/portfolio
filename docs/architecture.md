---
type: Architecture page
title: "Architecture"
description: "How the personal portfolio frontend is shaped and why."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:15:00-04:00 }
status: stable
---
# Architecture

A static, frontend-only personal portfolio built with React 19 (JavaScript), Vite 8, Tailwind CSS v4, React Router 7, Motion, Lucide, and React Icons. All code is written in English while the UI supports Brazilian Portuguese (`pt`, default) and English (`en`) as well as dark (default) and light themes.

## Shape

- `index.html`: entry document with a tiny inline script in `<head>` that applies the `.dark` class from `localStorage` before first paint to prevent theme flash.
- `src/index.css`: Tailwind CSS v4 entry defining `@custom-variant dark` and semantic design tokens (`canvas`, `surface`, `surface-hover`, `line`, `ink`, `muted`, `brand`) via `:root`, `.dark`, and `@theme inline`.
- `src/context/`: application-wide providers split into `.js` (context + hook) and `.jsx` (provider component) — currently `ThemeProvider` and `LanguageProvider`.
- `src/i18n/`: modular UI Copy grouped by Locale (`pt/`, `en/`) and re-exported from `src/i18n/index.js`.
- `src/data/`: structured Content Data (projects, experience, social links) where only translatable fields hold `{ pt, en }`.
- `src/components/`: reusable UI controls, shared primitives (`ui/`), and feature-scoped components (e.g., `admin/`).
- `src/lib/`: framework-agnostic domain logic grouped by feature (e.g., `lib/projects/` for schemas, validation, serialization, and catalogs — preferred over generic `utils/` or `helpers/`).
- `src/pages/`: route-level page components (`HomePage.jsx`, `AdminPage.jsx`).
- `src/App.jsx` & `src/main.jsx`: router setup and top-level provider composition.
- `tools/`: zero-dependency Node.js scripts enforcing repository knowledge consistency (`check-repo.js`), Conventional Commits (`check-commits.js`), and log entries (`log-add.js`).

## Naming conventions

- **React components (`.jsx`)**: `PascalCase` matching the exported component (except Vite's `src/main.jsx`).
- **Hooks, contexts, and JS modules (`.js`)**: `camelCase` (or lowercase single word) matching the primary export/purpose.
- **Directories, repo scripts, and docs**: `lowercase` / `kebab-case`.

## Why it is this shape

- Internationalization uses a lightweight custom React Context with modular `src/i18n/{pt,en}/` files instead of `react-i18next` to avoid extra runtime boilerplate for a two-locale portfolio ([ADR 0001](adr/0001-react-context-i18n.md)).
- Theming uses semantic Tailwind v4 color tokens (`canvas`, `surface`, `line`, `ink`, `muted`, `brand`) defined once in `src/index.css` so components stay free of repetitive `dark:` prefixes and palette adjustments happen in one place ([ADR 0002](adr/0002-semantic-tailwind-theme-tokens.md)).
- Repository documentation, specs, ADRs, skills, and Node.js integrity checkers follow a tailored agentic repository layout built for Antigravity (`agy`) without Python or cross-tool router clutter ([ADR 0003](adr/0003-agentic-repository-layout.md)).
- Portfolio project Content Data lives in a versioned static JSON file (`src/data/projects.json`) authored locally through a development-only `/admin` route that validates and exports JSON, keeping production completely static and backend-free ([ADR 0004](adr/0004-static-json-local-admin.md)).

## Sources

- [ADR 0001](adr/0001-react-context-i18n.md)
- [ADR 0002](adr/0002-semantic-tailwind-theme-tokens.md)
- [ADR 0003](adr/0003-agentic-repository-layout.md)
- [ADR 0004](adr/0004-static-json-local-admin.md)
