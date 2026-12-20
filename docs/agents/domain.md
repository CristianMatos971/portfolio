---
type: Agent configuration
title: "Domain docs"
description: "How the engineering skills read the glossary, ADRs, and specs in this single-context repository."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:15:00-04:00 }
status: stable
---
# Domain Docs

How the engineering skills should consume this repository's domain documentation when exploring the codebase.

## Before exploring, read these

- **`GLOSSARY.md`** at the repository root.
- **`docs/adr/`**: read ADRs that touch the area you are about to work in.
- **`specs/`**: the spec of the feature you are working on (`NNNN-slug.md`) and its plan (`NNNN-slug.plan.md`).

If any of these files do not exist yet, proceed silently.

## File structure

Single-context repo:

```text
/
├── GLOSSARY.md
├── docs/adr/
│   ├── 0001-react-context-i18n.md
│   └── 0002-semantic-tailwind-theme-tokens.md
├── specs/
└── src/
```

## Use the glossary's vocabulary

Use the exact terms defined in `GLOSSARY.md` (Canvas, Surface, Line, Ink, Locale, UI Copy, Content Data, Spec, Plan, Bundle). Do not drift to synonyms the glossary explicitly avoids.

## Flag ADR conflicts

If a proposal contradicts an existing ADR, surface it explicitly rather than silently overriding it:

> _Contradicts ADR-0002 (semantic Tailwind theme tokens), but worth reopening because…_
