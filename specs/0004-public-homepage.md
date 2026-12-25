---
type: Specification
title: "Spec 0004: public portfolio homepage"
description: "Single-page editorial public portfolio homepage with bilingual pt/en support, light and dark themes, non-archived project showcase, and landscape project detail dialog."
generated: { by: antigravity/gemini-neon, at: 2026-12-22T11:48:00-04:00 }
status: stable
---
# Spec 0004: public portfolio homepage

## Intent

Visitors landing on the portfolio root need an immediate, polished editorial introduction to the developer and their work without navigating a multi-page application. The homepage presents five cohesive sections—Hero, About, Selected Projects, Contact, and Footer—supporting both Portuguese (`pt`, default) and English (`en`) Locales as well as dark (default) and light themes, consuming non-archived project records directly from the single projects Content Data source while keeping all personal and interface copy in UI Copy.

## User scenarios

### Navigate smoothly and switch Locale or theme (P1)

- Given a visitor is on the homepage on desktop, when they click any navigation link (`Início`/`Home`, `Sobre`/`About`, `Projetos`/`Projects`, `Contato`/`Contact`) or the header CTA, then the page scrolls smoothly to the corresponding section without its heading being obscured by the fixed header.
- Given a visitor scrolls down the homepage, when a section enters the active viewport band, then the corresponding header navigation item highlights as active and the header transitions to a subtly opaque bar with a bottom border.
- Given a visitor toggles the Locale or theme control in the header, when the selection changes, then all homepage UI Copy, project text (falling back to `pt` if an `en` field is blank), and theme surfaces (`Canvas`, `Surface`, `Line`, `Ink`) update immediately and persist across reloads.
- Given a visitor is on a mobile viewport, when they activate the menu toggle, then an accessible navigation menu opens with all section links plus Locale/theme controls and closes when a link is chosen or `Escape` is pressed.
- Given the portfolio is running in development mode, when the owner views the homepage header, then a subtle `Admin` entry link to `/admin` is visible; in production builds, that link is absent.

### Read the hero introduction and about overview (P1)

- Given a visitor opens the homepage on a desktop viewport, when the first fold loads, then they immediately see the introductory label, name heading, professional summary, supporting copy, primary and secondary section actions, understated social links, and a minimal decorative geometric composition without stock photos or artificial avatars.
- Given a visitor scrolls to the About section, when they read the two-column layout, then they see a concise personal introduction alongside grouped areas of interest and technologies, with no fabricated statistics, years of experience, or skill progress bars.

### Browse visible projects and inspect project details without scrolling (P1)

- Given projects exist in Content Data, when the Selected Projects section renders, then all projects with `status: published` or `status: draft` appear while `status: archived` projects are hidden, ordered strictly by manual `order` ascending (tie-breaking by `id`) regardless of `featured`.
- Given a visible project has `status: draft`, when it renders on the homepage or in its detail view, then a subtle localized draft indicator distinguishes it from published projects.
- Given multiple visible projects are displayed, when viewed on desktop, then they appear as a vertical editorial sequence of large alternating showcases (image and text alternating alignment) showing a `16:9` uncropped cover screenshot, index number, localized category label, featured/draft indicators when applicable, title, subtitle, canonical technology labels, an explore action, and any available external links.
- Given a visitor clicks a project screenshot, title, or explore action on desktop, when the project detail dialog opens, then it presents a wide two-column landscape layout (media gallery + metadata on one side, description copy on the other, with external links and close action in the top bar) that fits comfortably within a standard desktop viewport without requiring modal-level scrolling, and closes via button, backdrop click, or `Escape`.
- Given a project has no external links or no cover image, when it renders, then empty links are omitted and a clean placeholder frame appears instead of a broken image.

### Reach out via contact links and return to top (P1)

- Given a visitor scrolls to the Contact section, when they inspect the call to action, then they see clear direct links for Email, GitHub, and LinkedIn with understated hover states and no contact form or backend submission.
- Given a visitor reaches the Footer, when they click the back-to-top action, then the page scrolls smoothly back to the Hero section.

### Respect motion preferences and responsive layouts (P2)

- Given a visitor has reduced motion enabled in their system preferences, when they browse or scroll the homepage, then entrance animations, hover zooms, and smooth-scroll motion are suppressed while all content remains immediately accessible.
- Given a visitor opens the homepage on desktop (`1440×900`, `1366×768`), tablet (`768×1024`), or mobile (`390×844`), when they scroll through all sections or open a project detail dialog, then the layout adapts cleanly with readable typography, comfortable touch targets, and no unintended horizontal overflow.

## Requirements

The key words MUST, MUST NOT, SHOULD, and MAY are to be interpreted as described in RFC 2119 and RFC 8174.

- FR-001: The homepage MUST be a single-page experience composed of five sections in order: Hero (`#inicio`), About (`#sobre`), Selected Projects (`#projetos`), Contact (`#contato`), and Footer.
- FR-002: A persistent top header MUST display a minimal brand/wordmark on the left, section navigation links with active-section highlighting, Locale (`pt`/`en`) and theme (dark/light) toggles, a subtle contact CTA, a responsive mobile menu on small viewports, and a development-only `/admin` link excluded from production builds.
- FR-003: Anchor navigation links MUST scroll smoothly to their target sections while accounting for the persistent header height so section headings are not clipped, and MUST respect `prefers-reduced-motion`.
- FR-004: The Hero section MUST present an introductory label, prominent name heading, professional description, supporting text, primary and secondary section CTAs, understated social links, and a minimal geometric accent without stock photography or synthetic profile avatars.
- FR-005: The About section MUST present an editorial heading, concise introduction, and grouped areas of interest/technologies without fabricated statistics, experience counters, or skill progress bars.
- FR-006: The Selected Projects section MUST consume project records directly from the single projects Content Data document (`src/data/projects.json`) without duplicating project data.
- FR-007: The Selected Projects section MUST display all projects whose `status` is `published` or `draft` and MUST hide projects whose `status` is `archived`, ordered strictly by manual `order` ascending (tie-breaking by `id` ascending) regardless of `featured`.
- FR-008: Each visible project MUST render as a large editorial showcase with consistent `16:9` uncropped cover media, alternating desktop alignment, localized category label, localized `draft` indicator when applicable, technology labels resolved from the predefined technology catalog, localized title and subtitle (falling back to `pt` if `en` is empty), an explore detail trigger, and only non-empty external links.
- FR-009: Activating a project showcase MUST open an accessible two-column landscape detail dialog displaying the cover and gallery image switcher alongside formatted Markdown description (headings, paragraphs, bullet lists, bold, inline code), technology labels, optional client context, and external links—sized to fit within a standard desktop viewport without requiring modal-level vertical scrolling, and closable via close button, backdrop click, or `Escape`.
- FR-010: The Contact section MUST provide direct interactive links for Email, GitHub, and LinkedIn without introducing a contact form or backend service.
- FR-011: The Footer MUST display the brand/name, current copyright year, social links, and a back-to-top anchor.
- FR-012: All homepage UI Copy and personal placeholders MUST be localized in both `pt` (default) and `en`, and all homepage surfaces MUST use the semantic theme tokens cleanly in both dark (default) and light themes.
- FR-013: Temporary sample projects (`sample-atlas-finance`, `sample-forma-studio`, `sample-taskflow`) alongside `nebula-drifter` MAY remain in `src/data/projects.json` for visual evaluation and MUST remain clearly identifiable and schema-valid.
- FR-014: The homepage MUST NOT alter the existing `/admin` CRUD functionality, projects JSON schema, or existing i18n/theme provider architecture.

## Success criteria

- SC-001: Every header navigation link, hero CTA, and footer back-to-top link scrolls accurately to its target section without clipping headings under the fixed header.
- SC-002: Adding, reordering, featuring, setting to `draft`, or archiving a project in Content Data immediately reflects on the homepage (showing `published` and `draft`, hiding `archived`) with zero broken images or empty links.
- SC-003: Opening any project's detail dialog on desktop (`1366×768` and `1440×900`) presents the gallery switcher, metadata, external links, and formatted Markdown description in a balanced two-column layout without requiring modal-level scrolling, and closes reliably via mouse and `Escape`.
- SC-004: Switching between `pt` and `en` Locales and between dark and light themes renders every homepage section and detail dialog with high contrast and no untranslated strings.
- SC-005: The homepage renders cleanly with zero horizontal overflow at `1440×900`, `1366×768`, `768×1024`, and `390×844` viewports, respects `prefers-reduced-motion`, and excludes `/admin` code from production builds.

## Out of scope

- Dedicated `/projects/:id` multi-page routing or category filtering/search on the public homepage.
- Backend contact forms, email delivery, analytics, or CMS integrations.
- Technology brand icon assets (deferred until a dedicated icon-mapping pass).

## Decisions

- [ADR 0001](../docs/adr/0001-react-context-i18n.md)
- [ADR 0002](../docs/adr/0002-semantic-tailwind-theme-tokens.md)
- [ADR 0004](../docs/adr/0004-static-json-local-admin.md)
