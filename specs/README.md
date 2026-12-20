---
type: Format
title: "Specification format"
description: "How specs and plans are written in this repository."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:15:00-04:00 }
status: stable
---
# Specifications

A spec says what a change must do before anyone, human or agent, writes code for it. The code is derived from the spec; the spec is the source and changes with the code.

## Files

- `NNNN-slug.md`: the spec, four digits, sequential, never renumbered. One per feature or bounded change.
- `NNNN-slug.plan.md`: the plan, how the spec is built. Optional for small specs.

Both carry Open Knowledge Format frontmatter (`type: Specification` and `type: Plan`), like every page under `docs/`, so one checker validates all of them.

A spec's `status` is its approval state, and every spec has one: `draft` while it is written and discussed, `stable` once approved, `deprecated` when the feature is removed or replaced. Approval is the checkpoint before any code is written.

## Spec format

Sections in this order, headings as written:

- `## Intent`: one paragraph, in the terms of `../GLOSSARY.md`, on what the user gets and why.
- `## User scenarios`: one `###` subsection per user story, highest priority first, marked `(P1)`, `(P2)`, each with acceptance scenarios in Given/When/Then form.
- `## Requirements`: numbered `FR-001`, `FR-002`, one testable sentence each, with RFC 2119 keywords in capitals (`MUST`, `MUST NOT`, `SHOULD`, `SHOULD NOT`, `MAY`). Write `[NEEDS CLARIFICATION: ...]` instead of guessing.
- `## Success criteria`: numbered `SC-001`, measurable outcomes that do not mention technology.
- `## Out of scope`: what this spec deliberately does not cover.
- Optional `## Decisions`: links to ADRs the spec depends on or creates.

A spec contains no implementation detail: no technology choices, no code references, no architecture.

## Plan format

Free-form, answering: which modules change, which interfaces appear, what data moves, where verification sits, and which ADRs it relies on or creates.

## Done

A spec is done when its acceptance scenarios are verified, every open `[NEEDS CLARIFICATION]` is resolved, and `npm run check` passes. `tools/check-repo.js` checks that every spec has a status, and that approved (`stable`) specs have the required sections in order, unique `FR`/`SC` numbers, and no open clarifications.

## Sources

- [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119) and [RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)
- [spec-kit specification template](https://github.com/github/spec-kit/blob/main/templates/spec-template.md)
