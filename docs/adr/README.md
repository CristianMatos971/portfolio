---
type: Format
title: "ADR format"
description: "When to write an architecture decision record and how."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:15:00-04:00 }
status: stable
---
# Architecture decision records

An ADR records one decision that shaped this project: what we decided, in what context, and why.

## When to write one

All three must hold:

1. **Hard to reverse.** Changing your mind later costs real effort.
2. **Surprising without context.** A future reader would look at the code and ask why.
3. **A real trade-off.** There were genuine alternatives and one was chosen for clear reasons.

## Format

File name: `NNNN-short-slug.md`, four digits, sequential, never renumbered.

```markdown
---
type: Architecture Decision Record
title: "Short title stating the decision"
description: "Short title stating the decision."
generated: { by: <actor>, at: <timestamp> }
status: stable
---
# Short title stating the decision

One to three sentences: the context, the decision, and why.
```

Optional sections when helpful:
- `## Considered options`
- `## Consequences`

## Rules

- ADRs are immutable once accepted (`status: stable`). To change a decision, create a new ADR and mark the old one `status: deprecated` with `superseded_by: NNNN`.
- Use terms from `../../GLOSSARY.md`.
- Every ADR must be listed in `docs/adr/index.md` and logged in `docs/log.md` via `npm run log:add`.
