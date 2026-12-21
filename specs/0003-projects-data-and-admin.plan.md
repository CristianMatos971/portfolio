---
type: Plan
title: "Plan 0003: projects content data and local admin"
description: "Architecture, DRY reusable UI primitives, pure data utilities, dev-only routing, and verification seams for Spec 0003."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T20:06:00-04:00 }
status: stable
---
# Plan 0003: projects content data and local admin

This plan implements [Spec 0003](0003-projects-data-and-admin.md) with strict separation between pure domain logic, reusable DRY UI primitives, and the dev-only admin feature—avoiding duplicated Tailwind utility chains and repeated form/validation code.

## Guiding principles

- **DRY UI primitives first**: Shared form controls, buttons, cards, badges, and confirmation dialogs live once in `src/components/ui/`, styled exclusively with semantic theme tokens (`canvas`, `surface`, `surface-hover`, `line`, `ink`, `muted`, `brand`) from `src/index.css` (ADR 0002). Both `/admin` and future public portfolio pages reuse them.
- **Pure domain layer**: All schema defaults, slugification, validation, warnings, reordering, path rewriting, and JSON serialization live in pure ESM modules under `src/lib/projects/` with zero React dependencies, making them directly unit-testable with `node --test`.
- **Zero new dependencies**: Built entirely with existing dependencies (`react`, `react-router-dom`, `lucide-react`, `tailwindcss`). No Markdown parser or form library is added.
- **Dev-only tree-shaking**: `import.meta.env.DEV` guards both the Home button and a lazy-loaded `/admin` route so production builds strip admin code completely.

## Modules & responsibilities

### 1. Content Data (`src/data/`)

- `src/data/projects.json`: Source of truth initialized to:
  ```json
  {
    "schemaVersion": 1,
    "projects": []
  }
  ```

### 2. Pure Project Domain Utilities (`src/lib/projects/`)

- `schema.js`:
  - Exports `PROJECTS_SCHEMA_VERSION = 1`, `PROJECT_CATEGORIES`, and `PROJECT_STATUSES`.
  - Exports factories: `createEmptyLocalizedText()`, `createEmptyImage(src = '')`, `createEmptyLink()`, `createEmptyProject(nextOrder = 1)`.
  - Exports `slugify(text)` (normalizes accents/diacritics via NFD, lowercases, collapses non-alphanumerics to single hyphens, trims edge hyphens).
  - Exports `rewriteProjectImagePaths(project, previousId, nextId)` returning `{ project, rewrittenCount }` when `/projects/<previousId>/` prefixes match.
- `technologies.js`:
  - Exports the curated `TECHNOLOGIES` catalog (`{ id, label, group }`) covering languages, frontend, backend, mobile, game-dev, databases, devops/tooling, and design/3D.
  - Exports `TECHNOLOGY_BY_ID`, `isValidTechnologyId(id)`, and `getTechnologyLabel(id)` with zero React or icon dependencies so icons can be mapped optionally in UI code later.
- `validation.js`:
  - Exports `isValidSlug(value)`, `isValidProjectImagePath(value)` (matches `/^\/projects\/.+\.png$/` without `..` traversal), `isValidHttpUrl(value)` (uses `new URL(value)` checking `http:` or `https:`).
  - Exports `validateProject(project, existingProjects, editingId)` returning a map of structured error keys (translated via UI Copy), including verifying all `technologies` entries exist in `TECHNOLOGY_BY_ID`.
  - Exports `getProjectWarnings(project)` returning structured warning keys (e.g., missing `en` translations when `status === 'published'`).
- `serialization.js`:
  - Exports `normalizeProject(project)` (trims strings, normalizes empty `cover` to `null`, filters blank technologies).
  - Exports `sortProjects(projects)` (ascending `order`, tie-breaking by `id.localeCompare`).
  - Exports `reorderProjects(projects, index, direction)` (moves item up/down and assigns clean sequential `order` values `1..N`).
  - Exports `serializeProjectsDocument(projects)` returning `JSON.stringify({ schemaVersion: 1, projects: sortProjects(...) }, null, 2) + '\n'`.
- `download.js`:
  - Exports `downloadJsonFile(filename, content)` using `Blob` + `URL.createObjectURL` + temporary anchor click + cleanup.

### 3. Reusable DRY UI Primitives (`src/components/ui/`)

Centralizes visual styling so no component repeats long Tailwind input/button/surface class lists:

- `styles.js`: Shared class constants (`CONTROL_BASE`, `CONTROL_ERROR`, `SURFACE_PANEL`, button variant/size maps, badge variant maps).
- `Button.jsx`: Reusable button (and `as` / `to` link support or companion `ButtonLink`) with variants (`primary`, `secondary`, `ghost`, `danger`) and sizes (`sm`, `md`).
- `Card.jsx`: Reusable `bg-surface border border-line rounded-lg` container with structured header divider and optional title/description/actions.
- `Badge.jsx`: Reusable compact rectangular chip (`rounded`) with semantic variants (`neutral`, `brand`, `success`, `warning`, `danger`).
- `TechBadge.jsx`: Reusable technology chip resolving canonical `id` to its display `label` from `technologies.js` (with optional `onRemove` action for editors and ready for optional icons in future public views).
- `Field.jsx`: Shared form field wrapper rendering `<label>`, required indicator, helper hint, child control, and inline error/warning message.
- `Input.jsx`, `Textarea.jsx`, `Select.jsx`, `Toggle.jsx`: Thin controlled inputs applying `CONTROL_BASE` + error ring automatically.
- `ConfirmDialog.jsx`: Reusable accessible confirmation modal (Escape key + backdrop click to cancel, confirm button with `danger` or `primary` variant) used for both delete and reset confirmations.

### 4. Dev-Only Admin Feature (`src/pages/AdminPage.jsx` & `src/components/admin/`)

- `useProjectsAdmin.js`: Custom hook owning:
  - `projects` state initialized from `src/data/projects.json` (normalized & sorted).
  - `selectedId` / `isCreating` state for the active editor panel.
  - `isDirty` computed by comparing serialized working JSON against the initial serialized JSON (accurate even if edits are reverted!).
  - `beforeunload` event listener active whenever `isDirty` is `true`.
  - CRUD + reorder + reset + export actions (`saveProject`, `deleteProject`, `moveProject`, `resetProjects`, `exportProjects`).
- `AdminPage.jsx`:
  - Sticky top bar (`h-14`) with Home back-link, title, `ThemeToggle`, `LanguageToggle`, Reset button (enabled when dirty), Export `projects.json` button, and context-aware New Project button.
  - Persistent dirty-state banner reminding the owner to download and replace `src/data/projects.json`.
  - Two dedicated full-width views under `<header>`: defaults to `ProjectList` (full-width catalog overview), and switches the entire `<main>` workspace to `ProjectForm` when creating or editing a project (returning to the catalog on save or cancel).
  - Uses `ConfirmDialog` for delete and reset actions.
- `ProjectList.jsx`:
  - Empty state with primary "New project" button when `projects.length === 0`.
  - Rich horizontal rows displaying order + move-up/move-down buttons, `16:9` cover thumbnail preview, title & subtitle (active Locale with `pt` fallback), `id`, `client`, `category` & `status` `Badge`s, `featured` indicator, missing-`en` warning badge, image/link counters, technology chips, edit button, and delete trigger.
- `ProjectForm.jsx`:
  - Sticky editor sub-toolbar with back-to-list button, active title, in-form `PT / EN` segmented control (independent of `useLanguage()`, with completeness indicators), and top Cancel / Save actions.
  - Low-scroll 12-column grid (`8 cols` for side-by-side title/subtitle + Markdown description + horizontal media rows; `4 cols` for identity/classification + technologies + external links).
  - Core fields using `Field` + `Input`/`Select`/`Textarea`/`Toggle`.
  - Auto-suggests `id` via `slugify(title.pt)` while creating until the owner edits `id` manually.
  - Shows a non-blocking folder-rename notice whenever an existing project's `id` changes and image paths are rewritten.
  - Composes:
    - `ImageField.jsx`: Shared component used for **both** `images.cover` and each item in `images.gallery` (DRY: handles `src`, suggested path button, localized `alt`, remove action, and live `<img>` preview with non-blocking missing-file badge via `onLoad`/`onError`).
    - `TechnologiesEditor.jsx`: Searchable autocomplete picker over `TECHNOLOGIES` (keyboard + click selection, no free-form text) displaying selected items as removable `TechBadge` chips.
    - `LinksEditor.jsx`: Dynamic list editor for `links` (`label[contentLang]` + `url` with field-level error display).

### 5. Routing & Home Integration (`src/App.jsx`)

- In `Home`: render a dev-only link button to `/admin` wrapped in `{import.meta.env.DEV && (...)}`.
- In `App`:
  - Define `const AdminPage = import.meta.env.DEV ? lazy(() => import('./pages/AdminPage')) : null`.
  - Inside `<Routes>`:
    - When `import.meta.env.DEV`: `<Route path="/admin" element={<Suspense fallback={null}><AdminPage /></Suspense>} />`.
    - Otherwise (production): `<Route path="/admin" element={<Navigate to="/" replace />} />`.

### 6. Internationalization (`src/i18n/`)

- `src/i18n/pt/projects.js` & `src/i18n/en/projects.js`: Canonical `categories` (`web`, `mobile`, `fullstack`, `backend`, `tooling`, `design`, `game-dev`) and `statuses` (`draft`, `published`, `archived`) labels — shared across `/admin` and future public project pages.
- `src/i18n/pt/admin.js` & `src/i18n/en/admin.js`: All admin headings, buttons, field labels, placeholders, validation messages (keyed to `validation.js` codes), warnings, empty states, and confirmation copy.
- `src/i18n/pt/home.js` & `src/i18n/en/home.js`: Add dev-only `adminButton` label.
- `src/i18n/index.js`: Register `projects` and `admin` namespaces under both `pt` and `en`.

## Verification & test seams

- **Pure domain unit tests (`src/lib/projects/projects.test.js`)**: Executed via Node's built-in test runner (`node --test src/lib/projects/*.test.js`), wired into `package.json` (`test:lib` and included in `npm run check`):
  - Slugification (accents, uppercase, punctuation, edge hyphens).
  - Schema validation (all valid/invalid cases for `id`, `pt` required fields, `category`, `status`, `order`, `/projects/.../*.png`, `cover: null`, `http(s)://` URLs, duplicate IDs on create vs. edit).
  - Non-blocking warnings (missing `en` on `published` vs. `draft`).
  - Path rewriting when `id` changes.
  - Sorting, up/down reordering, normalization, and exact deterministic JSON formatting (`schemaVersion: 1`, 2-space indent, trailing newline).
- **Production build gating check**: Run `npm run build` and verify that no admin chunks or `/admin` strings leak into `dist/`, and test `npm run preview` to confirm `/` hides the button and `/admin` redirects to `/`.
- **Quality checks**: `npm run check`, `npm run lint`, and `npm run build` must all pass cleanly.

## Decisions & follow-ups

- Relies on [ADR 0001](../docs/adr/0001-react-context-i18n.md), [ADR 0002](../docs/adr/0002-semantic-tailwind-theme-tokens.md), and [ADR 0004](../docs/adr/0004-static-json-local-admin.md).
