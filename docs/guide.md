---
type: Guide
title: "How this knowledge folder is kept"
description: "What lives where, and the rules for sources, compiled pages, the index, and the log."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:15:00-04:00 }
status: stable
---
# How this knowledge folder is kept

This folder is what an agent knows about the project beyond the code. It is an Open Knowledge Format bundle (OKF 0.2): raw material stays as received, compiled pages synthesise it, an index lists every page, and every change is logged. Agents read the index and follow pointers instead of loading the entire folder.

`index.md` holds only headings and entries (`* [Title](path) - description`). Everything that explains the folder lives on this page.

## What lives where

| Kind of knowledge | Lives in | Kind | Loaded |
|---|---|---|---|
| Terms and their meaning | `../GLOSSARY.md` | primary | on demand, pointed to from `AGENTS.md` |
| Decisions that are hard to reverse | `adr/` | primary | on demand |
| What a feature must do, and how it is built | `../specs/` | primary | per feature |
| How the system is shaped and why | `architecture.md` | secondary, compiled from code and ADRs | on demand |
| How the engineering skills find tracker and domain docs | `agents/` | primary | by the skills |
| How we work: steps, practices, skills | `workflow.md` | secondary | on demand |
| Research notes synthesizing outside material | `research/` | secondary, `type: Research note` | on demand |
| Raw material as received | `sources/` | primary, never edited | when checking compiled pages |
| What changed in this folder and why | `log.md` | newest first, entries never edited | on demand |
| Files that cannot carry frontmatter (PDF, images, etc.) | `../raw/`, outside the bundle | primary, never edited | when a source page points there |
| Ephemeral working notes and session handoffs | `../.scratch/`, ignored by Git | ephemeral | per task |

## Frontmatter

Every page except `index.md` and `log.md` starts with OKF frontmatter:

```yaml
---
type: Architecture page          # required, free text: Guide, Source, Architecture Decision Record, ...
title: "Architecture"
description: "One sentence on what the page is for."
generated: { by: antigravity/gemini-neon, at: 2026-12-20T10:15:00-04:00 }
status: draft                    # draft | stable | deprecated
---
```

## Rules

- **Every page is in its index.** Adding, renaming, or removing a page means updating the nearest `index.md` in the same change.
- **One log entry per change**, added with `npm run log:add -- "**Update**: what changed and why, with a [link](page.md)"` under a `## YYYY-MM-DD` heading, newest day and newest entry first.
- **Update in the same change.** A change that alters behaviour updates the docs that describe it.
- **Sources are never edited.** Raw files under `sources/` keep their original body; compiled pages cite them under `## Sources`.

## Sources

- [Open Knowledge Format, specification 0.2](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md)
- [Andrej Karpathy, LLM wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)
