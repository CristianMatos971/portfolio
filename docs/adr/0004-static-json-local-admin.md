---
type: Architecture Decision Record
title: "Static JSON Content Data authored via a dev-only local admin route"
description: "Project Content Data lives in a versioned JSON file authored through a development-only /admin route that exports JSON instead of using a backend or CMS."
generated: { by: antigravity/gemini-carbon, at: 2026-12-20T20:42:00-04:00 }
status: stable
---
# Static JSON Content Data authored via a dev-only local admin route

Portfolio projects need structured bilingual (`{ pt, en }`) metadata, local PNG galleries, manual ordering, and publication statuses without the operational cost, hosting dependencies, or attack surface of a backend service or third-party headless CMS. We store all project Content Data in a single versioned file (`src/data/projects.json`) alongside static PNG assets under `public/projects/`, and provide a development-only `/admin` route (`import.meta.env.DEV`) that performs in-memory CRUD, validation, and deterministic JSON export for the owner to place in the repository and commit.

## Considered options

- **Backend API and database**: supports live remote edits and file uploads, but adds hosting cost, authentication, secrets, and uptime maintenance for a single-author personal portfolio.
- **Third-party headless CMS (e.g., Sanity, Contentful)**: provides a hosted authoring UI, but introduces external runtime/build API dependencies, vendor lock-in, and schema sync overhead outside Git.
- **Hand-editing raw JSON with no admin UI**: zero UI code to maintain, but error-prone for bilingual nested objects (`{ pt, en }`), manual ordering, slug validation, and dynamic image/link arrays.

## Consequences

- Every content revision is peer-reviewed, versioned, and deployed atomically through Git with deterministic 2-space JSON formatting and zero runtime backend dependencies.
- Guarding `/admin` and its navigation triggers with `import.meta.env.DEV` plus lazy route loading strips all admin authoring code from the production bundle.
- Authoring requires a local development environment (`npm run dev`), manual placement of PNG files under `public/projects/`, and replacing `src/data/projects.json` with the downloaded export before committing.
