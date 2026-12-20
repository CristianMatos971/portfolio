---
type: Glossary
title: "Glossary"
description: "The portfolio project's own terms, opinionated, with the words to avoid."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:15:00-04:00 }
status: stable
---
# Portfolio Glossary

Domain and architecture terms for this personal portfolio frontend. Keep definitions to one or two sentences and use these exact terms in code, specs, and docs.

## Design & UI Tokens

**Canvas**:
The main page background color token (`bg-canvas`), tuned for comfortable reading in both dark and light themes.
_Avoid_: page-bg, base-bg, background-color

**Surface**:
An elevated container background token (`bg-surface`, `hover:bg-surface-hover`) used for cards, pills, navigation bars, and controls.
_Avoid_: card-bg, panel-bg

**Line**:
The border and divider color token (`border-line`) that separates surfaces and sections.
_Avoid_: border-border, stroke, divider-color

**Ink**:
The primary text color token (`text-ink`), paired with `muted` (`text-muted`) for secondary copy and `brand` (`text-brand`) for highlights and accents.
_Avoid_: text-text, foreground

## Internationalization

**Locale**:
The active user interface language code, restricted to `pt` (default, Brazilian Portuguese) or `en` (English).
_Avoid_: lang-code, translation-mode

**UI Copy**:
Static interface strings (navigation labels, buttons, headings, meta titles, tooltips) stored in `src/i18n/{pt,en}/`.
_Avoid_: hardcoded text, inline strings

**Content Data**:
Structured portfolio records (projects, experience entries, social links) stored in `src/data/`, carrying `{ pt, en }` objects only on translatable fields.
_Avoid_: translation JSON, mock data

## Workflow & Knowledge

**Spec**:
A file in `specs/NNNN-slug.md` defining what a feature must do: user scenarios, numbered requirements (`FR-NNN`), and success criteria (`SC-NNN`).
_Avoid_: requirements doc, story, ticket

**Plan**:
The companion `specs/NNNN-slug.plan.md` file stating how a spec is built (modules, data flow, test seams).
_Avoid_: design doc, technical spec

**Bundle**:
The `docs/` directory maintained in Open Knowledge Format (OKF 0.2): frontmatter on every page, an index, and a newest-first log.
_Avoid_: wiki, knowledge base
