# Personal Portfolio

Static, frontend-only personal portfolio built with React 19, Vite 8, Tailwind CSS v4, React Router 7, and Motion.

## Features

- **Single-page editorial layout:** smooth anchor navigation across Hero, About, Selected Projects, and Contact with active-section tracking.
- **Bilingual (`pt-BR` / `en`):** modular UI copy in `src/i18n/` and localized `{ pt, en }` project fields, persisted in `localStorage`.
- **Dark & light themes:** semantic Tailwind v4 tokens (`src/index.css`) with pre-paint theme initialization to avoid flash.
- **Project showcase & detail modal:** alternating `16:9` project cards, strict manual ordering, and a two-column detail modal with gallery navigation and formatted Markdown descriptions.
- **Dev-only local admin (`/admin`):** CRUD editor for projects, technology autocomplete catalog, validation, and deterministic JSON export (excluded from production builds via `import.meta.env.DEV`).

## How Data Works (No Backend / No Database)

All project content lives in a single versioned JSON file (`src/data/projects.json`) paired with static PNG screenshots under `public/projects/{project-id}/`:

1. Run the app locally (`npm run dev`) and open `/admin`.
2. Create, edit, reorder, or delete projects in session memory.
3. Export the validated, formatted `projects.json` file and replace `src/data/projects.json` (placing any new PNGs in `public/projects/{project-id}/`).
4. Commit and push. The static production build bundles the updated JSON and serves all content directly with zero backend or database.

## Scripts

```bash
npm install        # Install dependencies
npm run dev        # Start local dev server (enables /admin)
npm run build      # Build static production bundle (/admin excluded)
npm run check      # Run unit tests and repository consistency checks
npm run lint       # Run oxlint
```
