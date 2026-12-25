---
type: Plan
title: "Plan 0004: public portfolio homepage"
description: "Component architecture, bilingual i18n, dual-theme editorial tokens, non-scrolling landscape detail modal, and incremental commit plan for Spec 0004."
generated: { by: antigravity/gemini-neon, at: 2026-12-22T11:48:00-04:00 }
status: stable
---
# Plan 0004: public portfolio homepage

This plan implements [Spec 0004](0004-public-homepage.md) using the existing React 19, Vite 8, Tailwind CSS v4, Motion, Lucide, and React Icons stack with zero new npm dependencies.

## Design system & typography

- **`index.html`**: Load `Plus Jakarta Sans` (display headings), `Inter` (body copy), and `JetBrains Mono` (indices, eyebrows, technical metadata) via Google Fonts with system fallbacks, keeping the pre-paint `.dark` script intact.
- **`src/index.css`**:
  - Define editorial tokens for both **dark** (`.dark`: `#0b0f14` canvas, `#111821` surface, `#151e29` elevated surface, `#263342` line, `#f1f5f9` ink, `#9aa8b8` muted, `#6f8092` subtle, `#72a7ff` brand) and **light** (`:root`: `#f6f8fb` canvas, `#ffffff` surface, `#eef2f7` elevated surface, `#d5dee8` line, `#0f172a` ink, `#475569` muted, `#64748b` subtle, `#1d4ed8` brand), mapped through `@theme inline`.
  - Enable `scroll-behavior: smooth` inside `@media (prefers-reduced-motion: no-preference)`.

## Modules & responsibilities

### 1. Project selector helper (`src/lib/projects/serialization.js`)

- Export `getVisibleProjects(documentData)` (built on `parseInitialProjects`) that includes `published` and `draft` projects (excluding `archived`) ordered strictly by `order` ascending, then `id` ascending regardless of `featured`—directly unit-tested in `src/lib/projects/projects.test.js`.

### 2. Bilingual Homepage UI Copy (`src/i18n/`)

- `src/i18n/pt/home.js` & `src/i18n/en/home.js`: Mirror structured copy for `meta`, `brand`, `nav`, `hero`, `about`, `projects` (including modal labels), `contact`, and `footer`, keeping existing keys compatible.
- All homepage components read `lang` and `t` from `useLanguage()` (with `pt` fallback for optional `en` project fields).

### 3. Homepage Section Components (`src/components/home/` & `src/pages/HomePage.jsx`)

- `HomeHeader.jsx`: Fixed `h-16` header with scroll-aware background/border transition, `IntersectionObserver` active section tracking (`#inicio`, `#sobre`, `#projetos`, `#contato`), minimal `[SEU NOME]` wordmark, desktop nav, `ThemeToggle`, `LanguageToggle`, contact CTA, dev-only `Admin` link (`import.meta.env.DEV`), and accessible mobile menu drawer (`Escape` + click-to-close).
- `HeroSection.jsx`: First-fold asymmetric editorial layout (`lg:col-span-8` copy/CTAs/social row + `lg:col-span-4` restrained SVG geometric grid & availability card), respecting `useReducedMotion()`.
- `AboutSection.jsx`: Two-column editorial bio (`lg:col-span-7`) and grouped areas of interest/stack (`lg:col-span-5`) without fake metrics or skill bars.
- `ProjectsSection.jsx`: Reads `src/data/projects.json` via `getVisibleProjects`, rendering alternating `lg:grid-cols-12` (`7/5`) editorial showcases with `16:9` uncropped (`object-contain`) cover frames, subtle hover zoom (`motion-reduce:group-hover:scale-100`), localized category + featured + draft badges, `getTechnologyLabel(id)` tags, explore trigger, and non-empty external links.
- `ProjectDetailModal.jsx`: Wide two-column landscape dialog (`max-w-5xl`) designed to fit a standard desktop viewport without scrolling:
  - Compact top header with category, status/featured indicators, title, external link actions, and close `X` button.
  - Left column (`lg:col-span-7`): `16:9` active image (`object-contain`), compact thumbnail switcher strip, and concise inline metadata (`client` + `technologies`).
  - Right column (`lg:col-span-5`): Lead subtitle + compact formatted Markdown description (zero-dependency renderer for `##`, `###`, `- ` lists, `**bold**`, `` `code` ``), with internal overflow fallback only if an unusually long description exceeds viewport bounds.
- `ContactSection.jsx`: Two-column final CTA + clean list of Email, GitHub, and LinkedIn interactive links.
- `HomeFooter.jsx`: Minimal footer with brand, module-level copyright year (`CURRENT_YEAR` for React purity), social icons, and `#inicio` back-to-top link.
- `src/pages/HomePage.jsx`: Composes the header, five sections, and footer using `useLanguage()` and semantic theme tokens.

## Incremental commit slices (after spec approval)

1. `docs(home): approve spec 0004 and plan for public homepage` — promote Spec 0004 & Plan 0004 to `status: stable`.
2. `feat(projects): add visible project selector and sample showcase data` — `getVisibleProjects` helper + unit tests + sample project entries and local PNGs.
3. `feat(home): add dual-theme editorial palette, typography, and bilingual home i18n` — `index.html`, `src/index.css`, `src/i18n/pt/home.js`, `src/i18n/en/home.js`.
4. `feat(home): implement single-page editorial portfolio homepage` — `src/components/home/*` and `src/pages/HomePage.jsx`.

## Verification & test seams

- **Unit tests (`npm run test:lib`)**: Test `getVisibleProjects` (includes `published` and `draft`, excludes `archived`, and orders strictly by `order` ascending with `id` tie-breaking regardless of `featured`).
- **Content & asset integrity**: Verify every entry in `src/data/projects.json` passes `validateProject` and every referenced local PNG exists under `public/`.
- **Quality & production gating**: `npm run check`, `npm run lint`, `npm run build`, `npm run check:commits`, and verify zero `/admin` code/copy leaks into `dist/`.

## Decisions

- Relies on [ADR 0001](../docs/adr/0001-react-context-i18n.md), [ADR 0002](../docs/adr/0002-semantic-tailwind-theme-tokens.md), and [ADR 0004](../docs/adr/0004-static-json-local-admin.md).
