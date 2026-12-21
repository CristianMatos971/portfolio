---
type: Specification
title: "Spec 0003: projects content data and local admin"
description: "Data contract for portfolio projects and a development-only local admin workflow for CRUD and JSON export."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T20:06:00-04:00 }
status: stable
---
# Spec 0003: projects content data and local admin

## Intent

The portfolio owner wants to manage bilingual project Content Data without running a backend, database, or hosted CMS. A single versioned JSON document serves as the source of truth for all projects, and a development-only local admin interface lets the owner create, edit, reorder, delete, validate, and export that document cleanly before committing and deploying it—while keeping the admin completely absent from production builds.

## User scenarios

### Access the local admin only in development (P1)

- Given the portfolio is running in development mode, when the owner visits the Home page, then an entry button to open the `/admin` view is visible.
- Given the portfolio is running in development mode, when the owner opens `/admin`, then the local admin interface loads with the bundled projects Content Data.
- Given the portfolio is built for production, when a visitor opens the Home page, then no admin entry button is rendered.
- Given the portfolio is built for production, when a visitor navigates directly to `/admin`, then the admin interface is not exposed and the visitor is redirected to Home.

### Create, edit, and delete projects in the local admin (P1)

- Given the bundled projects Content Data is empty, when the owner opens `/admin`, then an empty state is shown with a clear action to create the first project.
- Given the owner creates a new project and types a Portuguese title, when the `id` field has not been manually customized, then a kebab-case `id` slug is auto-suggested from the Portuguese title and remains editable.
- Given the owner is editing a project, when they switch between the `pt` and `en` content tabs inside the editor, then they can enter localized text for `title`, `subtitle`, `description`, image `alt` descriptions, and external link `label`s without changing the site's global Locale.
- Given the owner is editing a project, when they select or remove technologies from the searchable technology catalog, or add, edit, or remove items in `images.gallery` or `links`, then those lists update accurately in the project draft.
- Given the owner changes an existing project's `id`, when the project has image paths prefixed with `/projects/<previous-id>/`, then those matching image paths are updated to `/projects/<new-id>/` and a notice reminds the owner to rename the corresponding local image folder.
- Given the owner selects delete on a project, when the confirmation dialog appears, then the project is only removed from the working list after explicit confirmation.

### Validate project data and preview local images (P1)

- Given the owner attempts to save a project with a missing required field, a malformed or duplicate `id`, an invalid category, status, or technology key, a non-numeric `order`, an image path that is not a root-relative `/projects/.../*.png` path, or an external link URL that is not `http://` or `https://`, when save is triggered, then saving is blocked and clear localized feedback identifies every invalid field.
- Given the owner saves a `published` project that is missing one or more `en` translations, when save is triggered, then saving succeeds and a non-blocking warning indicates incomplete English translations.
- Given the owner enters a local cover or gallery image path, when the preview renders and the local PNG file is not present yet, then a non-blocking missing-file indicator is shown without preventing the project from being saved.
- Given the owner leaves the cover image blank, when the project is saved, then `images.cover` is stored as `null`.

### Reorder projects and export projects Content Data (P1)

- Given multiple projects exist in `/admin`, when the owner edits a project's numeric `order` or uses the move-up / move-down controls, then the working list reflects the new order immediately.
- Given the owner triggers JSON export, when the download completes, then a file named `projects.json` is produced with `schemaVersion: 1`, 2-space indentation, a trailing newline, and `projects` sorted by `order` ascending.

### Guard against losing unexported edits (P2)

- Given the owner has created, edited, reordered, or deleted at least one project since the last load or export, when they remain on `/admin`, then a visible indicator reminds them that unexported changes exist.
- Given unexported changes exist, when the owner attempts to close or reload the browser tab, then the browser warns before leaving.
- Given unexported changes exist, when the owner triggers Reset and confirms, then the working list reverts to the bundled projects Content Data and the unexported-changes state clears.

### Respect portfolio Locale and theme preferences (P2)

- Given the owner is on `/admin`, when they toggle the site Locale between `pt` and `en`, then all admin UI Copy, category labels, status labels, validation errors, and warnings update immediately while the editor's active `pt`/`en` content tab stays independent.
- Given the owner is on `/admin`, when they toggle between dark and light themes, then all admin surfaces, controls, borders, and text update cleanly using the portfolio's theme tokens.

## Requirements

The key words MUST, MUST NOT, SHOULD, and MAY are to be interpreted as described in RFC 2119 and RFC 8174.

- FR-001: Portfolio projects MUST be stored in a single structured Content Data JSON document containing an integer `schemaVersion` initialized to `1` and a `projects` array initialized as empty (`[]`).
- FR-002: Each project record MUST include `id`, `title`, `subtitle`, `description`, `category`, `client`, `status`, `technologies`, `images` (`cover` and `gallery`), `links`, `featured`, and `order`.
- FR-003: Translatable project fields (`title`, `subtitle`, `description`, `images.cover.alt`, `images.gallery[].alt`, and `links[].label`) MUST be stored as `{ pt, en }` objects, and all other project fields MUST remain non-localized.
- FR-004: Project `category` MUST be one of the canonical keys `web`, `mobile`, `fullstack`, `backend`, `tooling`, `design`, or `game-dev`, project `status` MUST be one of `draft`, `published`, or `archived` (with display labels supplied by UI Copy for each Locale), and `technologies` MUST contain only unique canonical keys from the predefined technology catalog.
- FR-005: Project `id` MUST be a unique kebab-case slug (`a-z`, `0-9`, and single hyphens) and SHOULD be auto-suggested from the Portuguese title during project creation while remaining editable.
- FR-006: Every image `src` MUST be a root-relative PNG path under `/projects/` (matching `/projects/.../*.png`), SHOULD default to `/projects/{id}/cover.png` for a cover image, and `images.cover` MUST be `null` when no cover image is set.
- FR-007: Every external link `url` in `links` MUST be a valid `http://` or `https://` URL.
- FR-008: Saving a project MUST require a valid `id`, `category`, `status`, numeric `order`, and non-empty `pt` values for `title`, `subtitle`, and `description`; `en` translations, `client`, `images.cover`, `images.gallery`, `links`, and `technologies` MUST be optional.
- FR-009: The admin interface MUST show non-blocking warnings when a `published` project has missing `en` translations or when a configured image path does not resolve to an existing local PNG file, without blocking save.
- FR-010: The `/admin` route and the Home page entry button to `/admin` MUST exist only in development mode; in production builds, the Home entry button MUST NOT render and navigating to `/admin` MUST NOT expose the admin interface.
- FR-011: The admin interface MUST initialize its in-session working state from the bundled projects Content Data document and support creating, editing, deleting (with confirmation), and reordering (via numeric `order` and move-up / move-down controls) projects.
- FR-012: The admin editor MUST provide a searchable autocomplete selector over the predefined technology catalog for `technologies`, dynamic list controls for `images.gallery` and `links`, controls for `category`, `status`, and `featured`, a plain multi-line text input for Markdown `description`, live previews for cover and gallery images, and an in-form `pt`/`en` switcher independent of the global Locale.
- FR-013: When an existing project's `id` is changed, the admin interface MUST update any image paths prefixed with `/projects/<previous-id>/` to `/projects/<new-id>/` and notify the owner to rename the corresponding local image folder.
- FR-014: The admin interface MUST track unexported changes, display a persistent reminder while dirty, prompt before browser tab close or reload when dirty, and provide a confirmed reset action to restore the bundled Content Data.
- FR-015: Exporting MUST download a file named `projects.json` formatted with 2-space indentation, a trailing newline, `schemaVersion: 1`, and `projects` sorted by `order` ascending with deterministic tie-breaking by `id`.
- FR-016: All admin UI Copy, taxonomy labels, validation errors, and warnings MUST be localized in `pt` and `en` and follow the active dark or light theme.
- FR-017: The feature MUST NOT introduce a backend, database, authentication, JSON import flow, or image upload/conversion flow.

## Success criteria

- SC-001: An owner can create, edit, reorder, and delete projects locally in development mode and export a deterministic, schema-valid `projects.json` file with clean Git diffs.
- SC-002: Every invalid field input (malformed or duplicate `id`, missing required `pt` copy, invalid image path, invalid link URL, unknown category, status, or technology key) prevents saving and displays a clear localized explanation.
- SC-003: A production build hides the Home admin button and prevents access to `/admin`, leaving no admin interface accessible to visitors.
- SC-004: Toggling between `pt` and `en` Locales and between dark and light themes renders every admin control, label, and status indicator cleanly with no untranslated strings.

## Out of scope

- Public portfolio project listing, category filtering, featured highlights, and individual project detail pages (planned for a separate Spec).
- Live Markdown rendering or preview for `description`.
- Backend services, server-side persistence, authentication, JSON file import, and image upload or automatic image format conversion.

## Decisions

- [ADR 0001](../docs/adr/0001-react-context-i18n.md)
- [ADR 0002](../docs/adr/0002-semantic-tailwind-theme-tokens.md)
- [ADR 0004](../docs/adr/0004-static-json-local-admin.md)
